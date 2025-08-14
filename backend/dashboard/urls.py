
from django.urls import path
from . import views

urlpatterns = [
    path('sessions_by_channel/', views.sessions_by_channel, name='sessions_by_channel'),
    path('events/', views.events, name='events'),
    path('device_stats/', views.device_stats, name='device_stats'),
    path('sessions_by_employee/', views.sessions_by_employee, name='sessions_by_employee'),
    path('sales_analytics/', views.sales_analytics, name='sales_analytics'),
]
