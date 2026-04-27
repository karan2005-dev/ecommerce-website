from django.urls import path
from . import views
from .views import cart_total
urlpatterns = [
    path('featured-products/', views.featured_products),
    path('products/<int:pk>/', views.product_detail),
    path("add-to-cart/", views.add_to_cart),
    path('cart/<int:user_id>/', views.cart_items),
    path('cart/update/<int:item_id>/', views.update_cart_quantity),
    path('cart/remove/<int:item_id>/', views.remove_from_cart), 
    path("cart/total/", cart_total),
]
