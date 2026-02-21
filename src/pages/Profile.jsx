
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/auth-context';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { User, Package, Edit2, Check, X } from 'lucide-react';
import { toast } from 'sonner';

const Profile = () => {
  const { user, logout, updateUsername } = useAuth();
  const navigate = useNavigate();
  const [isEditingUsername, setIsEditingUsername] = useState(false);
  const [newUsername, setNewUsername] = useState('');
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (!user) {
      navigate('/auth');
      return;
    }

    setNewUsername(user.username);

    // Load orders
    const allOrders = JSON.parse(localStorage.getItem('orders') || '[]');
    const userOrders = allOrders.filter((order) => order.userEmail === user.email);
    setOrders(userOrders);
  }, [user, navigate]);

  const handleSaveUsername = () => {
    if (newUsername.trim() && newUsername !== user?.username) {
      updateUsername(newUsername.trim());
      toast.success('Username updated successfully!');
    }
    setIsEditingUsername(false);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
    toast.success('Logged out successfully');
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl font-bold text-foreground mb-8">My Profile</h1>

        <div className="grid gap-6">
          <Card className="shadow-card">
            <CardHeader>
              <div className="flex items-center gap-2">
                <User className="h-6 w-6 text-primary" />
                <CardTitle>Account Information</CardTitle>
              </div>
              <CardDescription>Manage your account details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label>Email</Label>
                <Input value={user.email} disabled className="bg-muted" />
              </div>

              <div className="space-y-2">
                <Label>Username</Label>
                <div className="flex gap-2">
                  {isEditingUsername ? (
                    <>
                      <Input
                        value={newUsername}
                        onChange={(e) => setNewUsername(e.target.value)}
                        placeholder="Enter new username"
                        className="flex-1"
                      />
                      <Button
                        size="icon"
                        onClick={handleSaveUsername}
                        className="bg-green-500 hover:bg-green-600"
                      >
                        <Check className="h-4 w-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="outline"
                        onClick={() => {
                          setIsEditingUsername(false);
                          setNewUsername(user.username);
                        }}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </>
                  ) : (
                    <>
                      <Input value={user.username} disabled className="flex-1 bg-muted" />
                      <Button
                        size="icon"
                        variant="outline"
                        onClick={() => setIsEditingUsername(true)}
                      >
                        <Edit2 className="h-4 w-4" />
                      </Button>
                    </>
                  )}
                </div>
              </div>

              <Button
                onClick={handleLogout}
                variant="destructive"
                className="w-full"
              >
                Logout
              </Button>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Package className="h-6 w-6 text-primary" />
                <CardTitle>Order History</CardTitle>
              </div>
              <CardDescription>View your previous orders</CardDescription>
            </CardHeader>
            <CardContent>
              {orders.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <Package className="h-16 w-16 mx-auto mb-4 opacity-50" />
                  <p>No orders yet</p>
                  <Button
                    onClick={() => navigate('/products')}
                    className="mt-4 bg-gradient-primary"
                  >
                    Start Shopping
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.map((order) => (
                    <div
                      key={order.id}
                      className="p-4 border rounded-lg hover:shadow-soft transition-shadow"
                    >
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <div className="font-semibold text-foreground">
                            Order #{order.id}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {new Date(order.date).toLocaleDateString('en-IN', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric'
                            })}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-bold text-primary">
                            ₹{order.total.toLocaleString()}
                          </div>
                        </div>
                      </div>
                      <div className="space-y-1">
                        {order.items.map((item, idx) => (
                          <div key={idx} className="text-sm text-muted-foreground">
                            {item.name} × {item.quantity}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Profile;
