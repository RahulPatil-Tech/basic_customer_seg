from sklearn.cluster import KMeans

def cluster_customers(data, n_clusters=3):
    n_samples = len(data)
    if n_samples < n_clusters:
        n_clusters = n_samples 

    model = KMeans(n_clusters=n_clusters, random_state=42)
    labels = model.fit_predict(data)
    return labels.tolist()