import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { 
  TrendingUp, 
  TrendingDown,
  DollarSign,
  ShoppingCart,
  Users,
  Package,
  ArrowUpRight,
  ArrowDownRight,
  MoreVertical,
  Eye
} from 'lucide-react';
import sampleData from '../data/sampleData.json';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';

const DashboardHome = () => {
  const [stats, setStats] = useState(sampleData.dashboardStats);
  const [salesData, setSalesData] = useState(sampleData.chartData.salesByMonth);
  const [recentOrders, setRecentOrders] = useState(sampleData.orders.slice(0, 5));
  const [topProducts, setTopProducts] = useState(sampleData.inventory.slice(0, 5));

  const statCards = [
    {
      title: 'Total Sales',
      value: `Rp ${stats.totalSales.toLocaleString('id-ID')}`,
      change: `+${stats.salesGrowth}%`,
      changeType: 'increase',
      icon: DollarSign,
      description: 'from last month'
    },
    {
      title: 'Total Orders',
      value: stats.totalOrders.toLocaleString('id-ID'),
      change: `+${stats.ordersGrowth}%`,
      changeType: 'increase',
      icon: ShoppingCart,
      description: 'from last month'
    },
    {
      title: 'Total Customers',
      value: stats.totalCustomers.toLocaleString('id-ID'),
      change: `+${stats.customersGrowth}%`,
      changeType: 'increase',
      icon: Users,
      description: 'from last month'
    },
    {
      title: 'Total Products',
      value: stats.totalProducts.toLocaleString('id-ID'),
      change: `+${stats.productsGrowth}%`,
      changeType: 'increase',
      icon: Package,
      description: 'from last month'
    }
  ];

  const getStatusColor = (status) => {
    const colors = {
      completed: 'bg-green-100 text-green-800',
      processing: 'bg-blue-100 text-blue-800',
      pending: 'bg-yellow-100 text-yellow-800',
      delivered: 'bg-green-100 text-green-800',
      shipped: 'bg-purple-100 text-purple-800',
      cancelled: 'bg-red-100 text-red-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const formatCurrency = (amount) => {
    return `Rp ${amount.toLocaleString('id-ID')}`;
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Dashboard</h1>
          <p className="text-slate-600 mt-1">Welcome back! Here's what's happening with your business.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="gap-2">
            <Eye className="w-4 h-4" />
            View Reports
          </Button>
          <Button className="gap-2 bg-blue-600 hover:bg-blue-700">
            <TrendingUp className="w-4 h-4" />
            Export Data
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card, index) => {
          const Icon = card.icon;
          return (
            <Card key={index} className="card-hover border-0 shadow-md">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-slate-600">{card.title}</p>
                    <p className="text-2xl font-bold text-slate-800">{card.value}</p>
                    <div className="flex items-center gap-1">
                      {card.changeType === 'increase' ? (
                        <ArrowUpRight className="w-4 h-4 text-green-600" />
                      ) : (
                        <ArrowDownRight className="w-4 h-4 text-red-600" />
                      )}
                      <span className={`text-sm font-medium ${
                        card.changeType === 'increase' ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {card.change}
                      </span>
                      <span className="text-sm text-slate-500">{card.description}</span>
                    </div>
                  </div>
                  <div className="p-3 bg-blue-50 rounded-full">
                    <Icon className="w-6 h-6 text-blue-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Charts and Tables Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales Chart */}
        <Card className="border-0 shadow-md">
          <CardHeader>
            <CardTitle className="text-xl text-slate-800">Sales Overview</CardTitle>
            <CardDescription>Monthly sales performance for the last 6 months</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {salesData.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-xs font-semibold text-blue-700">{item.month}</span>
                    </div>
                    <span className="font-medium text-slate-700">{item.month} 2024</span>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-slate-800">{formatCurrency(item.sales)}</p>
                    <Progress 
                      value={(item.sales / Math.max(...salesData.map(d => d.sales))) * 100} 
                      className="w-20 h-2 mt-1"
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Orders */}
        <Card className="border-0 shadow-md">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-xl text-slate-800">Recent Orders</CardTitle>
              <CardDescription>Latest orders from your customers</CardDescription>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm">
                  <MoreVertical className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>View All</DropdownMenuItem>
                <DropdownMenuItem>Export</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentOrders.map((order) => (
                <div key={order.id} className="flex items-center justify-between p-4 border border-slate-100 rounded-lg hover:bg-slate-50 transition-colors">
                  <div className="space-y-1">
                    <p className="font-semibold text-slate-800">{order.orderNumber}</p>
                    <p className="text-sm text-slate-600">{order.customer}</p>
                    <p className="text-xs text-slate-500">{order.date}</p>
                  </div>
                  <div className="text-right space-y-1">
                    <p className="font-semibold text-slate-800">{formatCurrency(order.total)}</p>
                    <Badge className={`text-xs ${getStatusColor(order.status)}`}>
                      {order.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Top Products */}
      <Card className="border-0 shadow-md">
        <CardHeader>
          <CardTitle className="text-xl text-slate-800">Top Products</CardTitle>
          <CardDescription>Best performing products in your inventory</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="text-left py-3 px-4 font-semibold text-slate-700">Product</th>
                  <th className="text-left py-3 px-4 font-semibold text-slate-700">Category</th>
                  <th className="text-left py-3 px-4 font-semibold text-slate-700">Stock</th>
                  <th className="text-left py-3 px-4 font-semibold text-slate-700">Price</th>
                  <th className="text-left py-3 px-4 font-semibold text-slate-700">Supplier</th>
                </tr>
              </thead>
              <tbody>
                {topProducts.map((product) => (
                  <tr key={product.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                    <td className="py-3 px-4">
                      <div className="font-medium text-slate-800">{product.name}</div>
                    </td>
                    <td className="py-3 px-4">
                      <Badge variant="outline" className="text-xs">
                        {product.category}
                      </Badge>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <span className="text-slate-700">{product.stock}</span>
                        <div className={`w-2 h-2 rounded-full ${
                          product.stock > 30 ? 'bg-green-500' : 
                          product.stock > 10 ? 'bg-yellow-500' : 'bg-red-500'
                        }`}></div>
                      </div>
                    </td>
                    <td className="py-3 px-4 font-medium text-slate-800">
                      {formatCurrency(product.price)}
                    </td>
                    <td className="py-3 px-4 text-slate-600">
                      {product.supplier}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DashboardHome;