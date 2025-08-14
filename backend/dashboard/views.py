
from django.http import JsonResponse


def sessions_by_channel(request):
    data = {
        "score": 75,
        "channels": [
            {"name": "Firewalls", "count": 4, "percentage": 100},
            {"name": "Ports", "count": 12, "percentage": 100},
            {"name": "Servers", "count": 233, "percentage": 100},
            {"name": "Firewalls (3)", "count": 7, "percentage": 100},
            {"name": "Firewalls (3)", "count": 6, "percentage": 70},
        ]
    }
    return JsonResponse(data)


def events(request):
    data = {
        "labels": ["Critical", "Error", "Warning"],
        "datasets": [
            {
                "label": "Critical",
                "data": [5, 7, 3],
                "color": "rgba(255, 99, 132, 1)"
            },
            {
                "label": "Error",
                "data": [3, 2, 6],
                "color": "rgba(54, 162, 235, 1)"
            },
            {
                "label": "Warning",
                "data": [4, 3, 5],
                "color": "rgba(255, 205, 86, 1)"
            },
        ]
    }
    return JsonResponse(data)


def device_stats(request):
    data = {
        "uptime": "195 days, 8 hours",
        "first_seen": "23 Sep 2019, 2:04 PM",
        "collected_time": "23 Sep 2019, 2:04 PM",
        "memory_space": "168.3GB"
    }
    return JsonResponse(data)


def sessions_by_employee(request):
    data = {
        "data": [
            {"employee": "Connor Chandler", "sessions": 4909},
            {"employee": "Russell Floyd", "sessions": 857},
            {"employee": "Douglas White", "sessions": 612},
            {"employee": "Alta Fletcher", "sessions": 233},
            {"employee": "Marguerite Pearson", "sessions": 233},
            {"employee": "Leonard Gutierrez", "sessions": 35},
            {"employee": "Helen Benson", "sessions": 158},
        ]
    }
    return JsonResponse(data)


def sales_analytics(request):
    data = {
        "labels": ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep"],
        "datasets": [
            {
                "label": "Online",
                "data": [23342, 15000, 16500, 20000, 21000, 24000, 23000, 25000, 26000],
                "color": "rgba(255, 99, 132, 1)"
            },
            {
                "label": "Offline",
                "data": [13221, 12000, 13500, 18000, 19000, 20000, 21000, 22000, 23000],
                "color": "rgba(54, 162, 235, 1)"
            },
            {
                "label": "Marketing",
                "data": [1542, 2000, 3000, 4000, 5000, 4500, 4800, 5000, 5500],
                "color": "rgba(255, 205, 86, 1)"
            },
        ],
        "total_earning": 287493,
        "increase": 5.43
    }
    return JsonResponse(data)
