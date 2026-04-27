# from django.db import models
# from django.conf import settings   # ✅ YEH ZAROORI HAI


# class Product(models.Model):
#     name = models.CharField(max_length=200)
#     price = models.DecimalField(max_digits=10, decimal_places=2)
#     description = models.TextField(blank=True)
#     image = models.ImageField(upload_to='products/')
#     is_featured = models.BooleanField(default=False)

#     def __str__(self):
#         return self.name


# class CartItem(models.Model):
#     user = models.ForeignKey(
#         settings.AUTH_USER_MODEL,     # ✅ FIX
#         on_delete=models.CASCADE,
#         related_name="cart_items"
#     )
#     product = models.ForeignKey(Product, on_delete=models.CASCADE)
#     quantity = models.PositiveIntegerField(default=1)
#     created_at = models.DateTimeField(auto_now_add=True)

#     def total_price(self):
#         return self.product.price * self.quantity

#     def __str__(self):
#         return f"{self.product.name} ({self.quantity})"


# class Order(models.Model):
#     STATUS_CHOICES = (
#         ("Pending", "Pending"),
#         ("Processing", "Processing"),
#         ("Delivered", "Delivered"),
#         ("Cancelled", "Cancelled"),
#     )

#     user = models.ForeignKey(
#         settings.AUTH_USER_MODEL,    # ✅ FIX
#         on_delete=models.CASCADE
#     )
#     total_amount = models.DecimalField(max_digits=10, decimal_places=2)
#     status = models.CharField(max_length=20, choices=STATUS_CHOICES, default="Pending")
#     created_at = models.DateTimeField(auto_now_add=True)

#     def __str__(self):
#         return f"Order #{self.id}"

from django.db import models
from django.conf import settings


class Product(models.Model):
    SIZE_CHOICES = [
        ("S", "Small"),
        ("M", "Medium"),
        ("L", "Large"),
        ("XL", "Extra Large"),
    ]

    name = models.CharField(max_length=200)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    description = models.TextField(blank=True)
    image = models.ImageField(upload_to='products/')

    size = models.CharField(max_length=5, choices=SIZE_CHOICES)
    color = models.CharField(max_length=30)
    stock = models.PositiveIntegerField(default=0)

    is_featured = models.BooleanField(default=False)

    def __str__(self):
        return f"{self.name} - {self.size}"


class CartItem(models.Model):
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="cart_items"
    )
    product = models.ForeignKey(Product, on_delete=models.CASCADE)
    quantity = models.PositiveIntegerField(default=1)
    created_at = models.DateTimeField(auto_now_add=True)

    def total_price(self):
        return self.product.price * self.quantity

    def __str__(self):
        return f"{self.product.name} ({self.quantity})"


class Order(models.Model):
    STATUS_CHOICES = (
        ("Pending", "Pending"),
        ("Processing", "Processing"),
        ("Delivered", "Delivered"),
        ("Cancelled", "Cancelled"),
    )

    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE
    )
    total_amount = models.DecimalField(max_digits=10, decimal_places=2)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default="Pending")
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Order #{self.id}"
