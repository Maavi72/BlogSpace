import requests
import json

def test_login():
    url = "http://localhost:8000/api/login/"
    data = {
        "username": "Muavia",
        "password": "admin123"
    }
    
    try:
        response = requests.post(url, json=data)
        if response.status_code == 200:
            print("Login Successful!")
            print(json.dumps(response.json(), indent=2))
        else:
            print(f"Login Failed: {response.status_code}")
            print(response.text)
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    test_login()
