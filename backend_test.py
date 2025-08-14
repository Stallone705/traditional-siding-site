import requests
import sys
from datetime import datetime
import json

class TraditionalSidingAPITester:
    def __init__(self, base_url="https://modern-facades-1.preview.emergentagent.com/api"):
        self.base_url = base_url
        self.tests_run = 0
        self.tests_passed = 0

    def run_test(self, name, method, endpoint, expected_status, data=None, params=None):
        """Run a single API test"""
        url = f"{self.base_url}/{endpoint}" if endpoint else self.base_url
        headers = {'Content-Type': 'application/json'}

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, params=params, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=10)

            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                try:
                    response_data = response.json()
                    print(f"   Response: {json.dumps(response_data, indent=2)[:200]}...")
                except:
                    print(f"   Response: {response.text[:200]}...")
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                print(f"   Response: {response.text[:200]}...")

            return success, response.json() if response.headers.get('content-type', '').startswith('application/json') else {}

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            return False, {}

    def test_root_endpoint(self):
        """Test root API endpoint"""
        return self.run_test("Root API Endpoint", "GET", "", 200)

    def test_create_status_check(self):
        """Test creating a status check"""
        test_data = {
            "client_name": f"test_client_{datetime.now().strftime('%H%M%S')}"
        }
        success, response = self.run_test(
            "Create Status Check",
            "POST", 
            "status",
            200,
            data=test_data
        )
        return success, response.get('id') if success else None

    def test_get_status_checks(self):
        """Test getting status checks"""
        return self.run_test("Get Status Checks", "GET", "status", 200)

    def test_get_projects(self):
        """Test getting projects"""
        return self.run_test("Get Projects", "GET", "projects", 200)

    def test_get_projects_with_filter(self):
        """Test getting projects with material filter"""
        return self.run_test(
            "Get Projects with Material Filter", 
            "GET", 
            "projects", 
            200, 
            params={"material": "Hardie Board"}
        )

    def test_create_project(self):
        """Test creating a project"""
        test_project = {
            "title": "Test Project",
            "location": "Louisville, KY",
            "material_type": "Hardie Board",
            "style_type": "Board & Batten",
            "description": "Test project for API testing",
            "image_url": "https://example.com/test.jpg"
        }
        success, response = self.run_test(
            "Create Project",
            "POST",
            "projects", 
            200,
            data=test_project
        )
        return success, response.get('id') if success else None

    def test_get_testimonials(self):
        """Test getting testimonials"""
        return self.run_test("Get Testimonials", "GET", "testimonials", 200)

    def test_create_testimonial(self):
        """Test creating a testimonial"""
        test_testimonial = {
            "name": "Test Customer",
            "location": "Lexington, KY", 
            "rating": 5,
            "review": "Excellent service and quality work!",
            "service_type": "Hardie Board Installation"
        }
        success, response = self.run_test(
            "Create Testimonial",
            "POST",
            "testimonials",
            200,
            data=test_testimonial
        )
        return success, response.get('id') if success else None

def main():
    print("🚀 Starting Traditional Siding API Tests")
    print("=" * 50)
    
    # Setup
    tester = TraditionalSidingAPITester()

    # Run tests
    print("\n📡 Testing Basic Endpoints...")
    tester.test_root_endpoint()
    
    print("\n📊 Testing Status Check Endpoints...")
    success, status_id = tester.test_create_status_check()
    tester.test_get_status_checks()

    print("\n🏠 Testing Project Endpoints...")
    tester.test_get_projects()
    tester.test_get_projects_with_filter()
    success, project_id = tester.test_create_project()

    print("\n⭐ Testing Testimonial Endpoints...")
    tester.test_get_testimonials()
    success, testimonial_id = tester.test_create_testimonial()

    # Print results
    print("\n" + "=" * 50)
    print(f"📊 FINAL RESULTS:")
    print(f"   Tests Run: {tester.tests_run}")
    print(f"   Tests Passed: {tester.tests_passed}")
    print(f"   Success Rate: {(tester.tests_passed/tester.tests_run)*100:.1f}%")
    
    if tester.tests_passed == tester.tests_run:
        print("🎉 All tests passed! Backend API is working correctly.")
        return 0
    else:
        print(f"⚠️  {tester.tests_run - tester.tests_passed} tests failed. Check backend implementation.")
        return 1

if __name__ == "__main__":
    sys.exit(main())