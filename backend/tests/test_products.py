def test_get_products(client):
    response = client.get("/api/products")
    assert response.status_code == 200
    body = response.json()
    assert body["count"] >= 12
    assert body["items"][0]["name"]
    assert body["items"][0]["price"] > 0


def test_get_product_by_id(client):
    listing = client.get("/api/products").json()["items"][0]
    response = client.get(f"/api/products/{listing['id']}")
    assert response.status_code == 200
    assert response.json()["name"] == listing["name"]


def test_invalid_product_id(client):
    response = client.get("/api/products/99999")
    assert response.status_code == 404
    assert "not found" in response.json()["detail"].lower()


def test_search_products(client):
    response = client.get("/api/products/search", params={"q": "sony"})
    assert response.status_code == 200
    names = [item["name"].lower() for item in response.json()["items"]]
    assert any("sony" in name for name in names)


def test_health(client):
    response = client.get("/api/health")
    assert response.status_code == 200
    assert response.json()["status"] == "ok"
