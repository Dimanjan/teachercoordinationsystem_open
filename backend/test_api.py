#!/usr/bin/env python
"""
Simple API test script
"""
import requests
import json

BASE_URL = "http://localhost:8000/api"

def test_api_endpoints():
    """Test basic API endpoints"""
    print("Testing Teacher Coordination System API...")
    
    # Test user registration
    print("\n1. Testing user registration...")
    register_data = {
        "username": "testuser",
        "email": "test@example.com",
        "password": "testpass123",
        "password_confirm": "testpass123",
        "first_name": "Test",
        "last_name": "User",
        "account_type": "student_paid"
    }
    
    try:
        response = requests.post(f"{BASE_URL}/auth/register/", json=register_data)
        print(f"Registration status: {response.status_code}")
        if response.status_code == 201:
            print("✅ User registration successful")
            user_data = response.json()
            print(f"User ID: {user_data['user']['id']}")
        else:
            print(f"❌ Registration failed: {response.text}")
    except Exception as e:
        print(f"❌ Registration error: {e}")
    
    # Test login
    print("\n2. Testing user login...")
    login_data = {
        "username": "testuser",
        "password": "testpass123"
    }
    
    try:
        response = requests.post(f"{BASE_URL}/auth/login/", json=login_data)
        print(f"Login status: {response.status_code}")
        if response.status_code == 200:
            print("✅ User login successful")
            login_response = response.json()
            access_token = login_response['tokens']['access']
            print(f"Access token received: {access_token[:20]}...")
            
            # Test authenticated endpoint
            headers = {"Authorization": f"Bearer {access_token}"}
            profile_response = requests.get(f"{BASE_URL}/auth/profile/", headers=headers)
            print(f"Profile status: {profile_response.status_code}")
            if profile_response.status_code == 200:
                print("✅ Profile access successful")
            else:
                print(f"❌ Profile access failed: {profile_response.text}")
                
        else:
            print(f"❌ Login failed: {response.text}")
    except Exception as e:
        print(f"❌ Login error: {e}")
    
    # Test routine creation (if mentor)
    print("\n3. Testing routine creation...")
    try:
        # First create a mentor user
        mentor_data = {
            "username": "mentor",
            "email": "mentor@example.com",
            "password": "testpass123",
            "password_confirm": "testpass123",
            "first_name": "Mentor",
            "last_name": "User",
            "account_type": "mentor_verified"
        }
        
        mentor_response = requests.post(f"{BASE_URL}/auth/register/", json=mentor_data)
        if mentor_response.status_code == 201:
            mentor_login = requests.post(f"{BASE_URL}/auth/login/", json={
                "username": "mentor",
                "password": "testpass123"
            })
            
            if mentor_login.status_code == 200:
                mentor_token = mentor_login.json()['tokens']['access']
                mentor_headers = {"Authorization": f"Bearer {mentor_token}"}
                
                # Create a routine
                routine_data = {
                    "subject": "Mathematics",
                    "start_time": "2024-12-01T10:00:00Z",
                    "end_time": "2024-12-01T11:00:00Z",
                    "selection_mode": "vote"
                }
                
                routine_response = requests.post(f"{BASE_URL}/routines/", 
                                               json=routine_data, 
                                               headers=mentor_headers)
                print(f"Routine creation status: {routine_response.status_code}")
                if routine_response.status_code == 201:
                    print("✅ Routine creation successful")
                else:
                    print(f"❌ Routine creation failed: {routine_response.text}")
            else:
                print("❌ Mentor login failed")
        else:
            print("❌ Mentor registration failed")
    except Exception as e:
        print(f"❌ Routine creation error: {e}")
    
    print("\n✅ API testing completed!")

if __name__ == "__main__":
    test_api_endpoints()

