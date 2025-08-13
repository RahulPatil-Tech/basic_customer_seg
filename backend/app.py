from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_jwt_extended import JWTManager, create_access_token, jwt_required
from model import cluster_customers
import pandas as pd

app = Flask(__name__)
CORS(app)

app.config['JWT_SECRET_KEY'] = '8F5D6sd4SD4SDxVF'
jwt = JWTManager(app)

USER = {
    "username": "admin",
    "password": "password123"
}

@app.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    if not data or 'username' not in data or 'password' not in data:
        return jsonify({"msg": "Missing username or password"}), 400

    if data['username'] == USER['username'] and data['password'] == USER['password']:
        access_token = create_access_token(identity=data['username'])
        return jsonify(access_token=access_token)
    return jsonify({"msg": "Invalid credentials"}), 401

@app.route('/cluster', methods=['POST'])
@jwt_required()
def cluster():
    data = request.get_json()
    if not data or 'customers' not in data:
        return jsonify({"msg": "Missing customer data"}), 400

    try:
        print("Received data:", data)
        df = pd.DataFrame(data['customers'])
        print("DataFrame preview:\n", df.head())

        # Optionally accept n_clusters from request, else default to 3
        n_clusters = data.get("n_clusters", 3)
        labels = cluster_customers(df, n_clusters=n_clusters)

        return jsonify({"labels": labels if isinstance(labels, list) else labels.tolist()})

    except Exception as e:
        print("Error in clustering:", e)
        return jsonify({"msg": str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True)
