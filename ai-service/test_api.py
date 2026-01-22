"""
Example: How to test the OCR API
This script demonstrates how to use the OCR API with Python
"""
import requests
import json
from pathlib import Path


# API Configuration
API_BASE_URL = "http://localhost:8000"
OCR_ENDPOINT = f"{API_BASE_URL}/api/ocr"
SIMPLE_OCR_ENDPOINT = f"{API_BASE_URL}/api/ocr/simple"


def test_health_check():
    """Test if the API is running"""
    print("Testing health check...")
    response = requests.get(f"{API_BASE_URL}/")
    print(f"Status: {response.status_code}")
    print(f"Response: {json.dumps(response.json(), indent=2)}\n")


def test_ocr_with_boxes(image_path: str):
    """
    Test OCR with bounding boxes
    
    Args:
        image_path: Path to the image file
    """
    print(f"Testing OCR with bounding boxes on: {image_path}")
    
    # Check if file exists
    if not Path(image_path).exists():
        print(f"Error: File not found: {image_path}")
        return
    
    # Prepare file
    files = {"file": open(image_path, "rb")}
    
    # Send request
    try:
        response = requests.post(OCR_ENDPOINT, files=files)
        
        if response.status_code == 200:
            result = response.json()
            
            print(f"\n✅ Success!")
            print(f"Processing time: {result['processing_time_ms']}ms")
            print(f"Total detections: {result['total_detections']}")
            print(f"\n📝 Extracted Text:\n{result['text']}")
            
            print(f"\n📦 Bounding Boxes:")
            for i, box in enumerate(result['boxes'], 1):
                print(f"  {i}. '{box['text']}'")
                print(f"     Position: ({box['x']}, {box['y']})")
                print(f"     Size: {box['width']}x{box['height']}")
                print(f"     Confidence: {box['confidence']:.4f}")
        else:
            print(f"❌ Error: {response.status_code}")
            print(f"Response: {response.json()}")
    
    except Exception as e:
        print(f"❌ Exception: {str(e)}")
    
    finally:
        files["file"].close()
    
    print("\n" + "="*60 + "\n")


def test_simple_ocr(image_path: str):
    """
    Test simple OCR (text only, faster)
    
    Args:
        image_path: Path to the image file
    """
    print(f"Testing simple OCR on: {image_path}")
    
    # Check if file exists
    if not Path(image_path).exists():
        print(f"Error: File not found: {image_path}")
        return
    
    # Prepare file
    files = {"file": open(image_path, "rb")}
    
    # Send request
    try:
        response = requests.post(SIMPLE_OCR_ENDPOINT, files=files)
        
        if response.status_code == 200:
            result = response.json()
            
            print(f"\n✅ Success!")
            print(f"Processing time: {result['processing_time_ms']}ms")
            print(f"\n📝 Extracted Text:\n{result['text']}")
        else:
            print(f"❌ Error: {response.status_code}")
            print(f"Response: {response.json()}")
    
    except Exception as e:
        print(f"❌ Exception: {str(e)}")
    
    finally:
        files["file"].close()
    
    print("\n" + "="*60 + "\n")


def test_api_docs():
    """Print API documentation URLs"""
    print("📚 API Documentation:")
    print(f"  Swagger UI: {API_BASE_URL}/docs")
    print(f"  ReDoc: {API_BASE_URL}/redoc")
    print("\n" + "="*60 + "\n")


if __name__ == "__main__":
    print("="*60)
    print("OCR API Test Script")
    print("="*60 + "\n")
    
    # Test health check
    test_health_check()
    
    # Print documentation URLs
    test_api_docs()
    
    # Example: Test with an image
    # Replace with your actual image path
    test_image = "test-image.jpg"
    
    print(f"ℹ️  To test OCR, replace 'test-image.jpg' with your image path")
    print(f"ℹ️  Uncomment the lines below in the script:\n")
    
    # Uncomment these lines and provide a real image path
    # test_ocr_with_boxes(test_image)
    # test_simple_ocr(test_image)
    
    print("\n" + "="*60)
    print("Example Usage:")
    print("="*60)
    print("""
# Test with your image
test_ocr_with_boxes('path/to/your/image.jpg')

# Or test simple OCR
test_simple_ocr('path/to/your/image.png')
    """)
