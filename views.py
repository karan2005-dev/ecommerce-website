# @csrf_exempt
# def login_api(request):
#     if request.method == "POST":
#         data = json.loads(request.body)

#         username = data.get("username")
#         password = data.get("password")

#         user = authenticate(username=username, password=password)

#         if user is not None:
#             return JsonResponse({"message": "Login successful", "user": user.username})
#         else:
#             return JsonResponse({"message": "Invalid credentials"}, status=400)

#     return JsonResponse({"message": "POST method required"}, status=400)
from django.http import JsonResponse
from .models import Product
from django.contrib.auth.models import User
from .serializers import CartItemSerializer

def featured_products(request):
    products = Product.objects.filter(is_featured=True).values('id', 'name', 'price', 'image')
    return JsonResponse(list(products), safe=False)
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Product
from .models import Product, CartItem
from .serializers import ProductSerializer

@api_view(['GET'])
def featured_products(request):
    products = Product.objects.filter(is_featured=True)
    serializer = ProductSerializer(products, many=True)
    return Response(serializer.data)

@api_view(['GET'])
def product_detail(request, pk):
    try:
        product = Product.objects.get(pk=pk)
    except Product.DoesNotExist:
        return Response({"error": "Product not found"}, status=404)

    serializer = ProductSerializer(product)
    return Response(serializer.data)
@api_view(['POST'])
def add_to_cart(request):
    user_id = request.data.get("user_id")
    product_id = request.data.get("product_id")
    quantity = request.data.get("quantity", 1)

    if not user_id or not product_id:
        return Response({"error": "user_id & product_id required"}, status=400)

    user = User.objects.get(id=user_id)
    product = Product.objects.get(id=product_id)

    cart_item, created = CartItem.objects.get_or_create(
        user=user,
        product=product
    )

    if not created:
        cart_item.quantity += quantity
    else:
        cart_item.quantity = quantity

    cart_item.save()

    return Response({
        "message": "Product added to cart",
        "product": product.name,
        "quantity": cart_item.quantity
    })

@api_view(['GET'])
def cart_items(request, user_id):
    items = CartItem.objects.filter(user_id=user_id)
    serializer = CartItemSerializer(items, many=True)
    return Response(serializer.data)
@api_view(['POST'])
def update_cart_quantity(request, item_id):
    action = request.data.get("action")  # increase / decrease
    item = CartItem.objects.get(id=item_id)

    if action == "increase":
        item.quantity += 1
    elif action == "decrease" and item.quantity > 1:
        item.quantity -= 1

    item.save()
    return Response({
        "quantity": item.quantity
    })
    
@api_view(['DELETE'])
def remove_from_cart(request, item_id):
    CartItem.objects.filter(id=item_id).delete()
    return Response({"message": "Item removed"})

@api_view(['GET'])
def cart_total(request):
    items = CartItem.objects.filter(user=request.user)

    total = 0
    for item in items:
        total += item.product.price * item.quantity

    return Response({"total": total})
    