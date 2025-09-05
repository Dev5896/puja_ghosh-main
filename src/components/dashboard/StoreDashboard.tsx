
import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useToast } from "@/hooks/use-toast";
import { Store, Plus, Edit, Image } from "lucide-react";
import { supabase } from "@/lib/supabase";

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
}

const StoreDashboard = () => {
  const { toast } = useToast();
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  
  const [newProduct, setNewProduct] = useState<Omit<Product, 'id'>>({
    name: "",
    price: 0,
    image: "/lovable-uploads/af2fe965-fbbd-474f-acb0-b68b74cf63c7.png",
    description: ""
  });

  // For simulating image selection
  const availableImages = [
    "/lovable-uploads/af2fe965-fbbd-474f-acb0-b68b74cf63c7.png",
    "/placeholder.svg"
  ];

  // Load products from Supabase on component mount
  useEffect(() => {
    async function fetchProducts() {
      try {
        const { data, error } = await supabase
          .from('store_products')
          .select('*')
          .order('id', { ascending: true });
        
        if (error) throw error;
        
        if (data && data.length > 0) {
          setProducts(data);
        } else {
          // Try loading from localStorage as fallback
          const savedProducts = localStorage.getItem('storeProducts');
          if (savedProducts) {
            try {
              setProducts(JSON.parse(savedProducts));
            } catch (error) {
              console.error('Failed to parse products from localStorage', error);
              setDefaultProducts();
            }
          } else {
            setDefaultProducts();
          }
        }
      } catch (error) {
        console.error('Error fetching products:', error);
        
        // Fallback to localStorage if Supabase fails
        const savedProducts = localStorage.getItem('storeProducts');
        if (savedProducts) {
          try {
            setProducts(JSON.parse(savedProducts));
          } catch (error) {
            console.error('Failed to parse products from localStorage', error);
            setDefaultProducts();
          }
        } else {
          setDefaultProducts();
        }
      }
    }
    
    fetchProducts();
  }, []);

  // Set default products when no data is available
  const setDefaultProducts = () => {
    const defaultProducts = [
      {
        id: 1,
        name: "Music Album",
        price: 999,
        image: "/lovable-uploads/af2fe965-fbbd-474f-acb0-b68b74cf63c7.png",
        description: "Digital album with all latest tracks"
      },
      {
        id: 2,
        name: "Concert T-Shirt",
        price: 1499,
        image: "/lovable-uploads/af2fe965-fbbd-474f-acb0-b68b74cf63c7.png",
        description: "Limited edition concert merchandise"
      },
      {
        id: 3,
        name: "Music Lessons (1 Month)",
        price: 3999,
        image: "/lovable-uploads/af2fe965-fbbd-474f-acb0-b68b74cf63c7.png",
        description: "Online music lessons for beginners"
      }
    ];
    setProducts(defaultProducts);
  };

  const handleAddProduct = async () => {
    if (newProduct.name && newProduct.price > 0 && newProduct.description) {
      setIsLoading(true);
      
      const newId = products.length > 0 ? Math.max(...products.map(product => product.id)) + 1 : 1;
      const newProductWithId = { ...newProduct, id: newId };
      const updatedProducts = [...products, newProductWithId];
      
      try {
        // Add to Supabase
        const { error } = await supabase
          .from('store_products')
          .insert(newProductWithId);
        
        if (error) throw error;
        
        // Update local state and localStorage
        setProducts(updatedProducts);
        localStorage.setItem('storeProducts', JSON.stringify(updatedProducts));
        
        // Clear form
        setNewProduct({
          name: "",
          price: 0,
          image: "/lovable-uploads/af2fe965-fbbd-474f-acb0-b68b74cf63c7.png",
          description: ""
        });
        
        toast({
          title: "Product added",
          description: "The new product has been added to the store."
        });
      } catch (error) {
        console.error('Error adding product:', error);
        
        // Fallback to localStorage
        setProducts(updatedProducts);
        localStorage.setItem('storeProducts', JSON.stringify(updatedProducts));
        
        toast({
          title: "Product added locally",
          description: "Could not save to database, but product was added locally."
        });
      } finally {
        setIsLoading(false);
      }
    } else {
      toast({
        title: "Missing information",
        description: "Please fill in all fields and ensure price is greater than 0",
        variant: "destructive"
      });
    }
  };

  const handleSaveChanges = async () => {
    setIsLoading(true);
    
    try {
      // Save to Supabase - delete all and insert current products
      const { error: deleteError } = await supabase
        .from('store_products')
        .delete()
        .not('id', 'eq', 0); // Delete all records
      
      if (deleteError) throw deleteError;
      
      const { error: insertError } = await supabase
        .from('store_products')
        .insert(products);
      
      if (insertError) throw insertError;
      
      // Save to localStorage as backup
      localStorage.setItem('storeProducts', JSON.stringify(products));
      
      toast({
        title: "Changes saved",
        description: "Your store product changes have been saved and will be visible on the website."
      });
    } catch (error) {
      console.error('Error saving products:', error);
      
      // Save to localStorage as fallback
      localStorage.setItem('storeProducts', JSON.stringify(products));
      
      toast({
        title: "Changes saved locally",
        description: "Could not save to database, but changes were saved locally."
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Store className="mr-2" />
            Store Products
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Image</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Price (₹)</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {products.map((product) => (
                  <TableRow key={product.id}>
                    <TableCell>{product.id}</TableCell>
                    <TableCell>
                      <img 
                        src={product.image} 
                        alt={product.name}
                        className="w-10 h-10 object-cover rounded"
                      />
                    </TableCell>
                    <TableCell>{product.name}</TableCell>
                    <TableCell>₹{product.price}</TableCell>
                    <TableCell className="truncate max-w-[200px]">{product.description}</TableCell>
                    <TableCell>
                      <Button variant="outline" size="sm">
                        <Edit className="h-4 w-4 mr-1" />
                        Edit
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            
            <Card className="border-dashed">
              <CardHeader>
                <CardTitle className="text-sm font-medium">Add New Product</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Product Name</Label>
                      <Input 
                        id="name" 
                        value={newProduct.name}
                        onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                        placeholder="Enter product name"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="price">Price (₹)</Label>
                      <Input 
                        id="price" 
                        type="number"
                        value={newProduct.price || ''}
                        onChange={(e) => setNewProduct({...newProduct, price: Number(e.target.value)})}
                        placeholder="Enter price"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="image">Product Image</Label>
                    <div className="grid grid-cols-2 gap-2 mt-2">
                      {availableImages.map((img, index) => (
                        <div 
                          key={index} 
                          onClick={() => setNewProduct({...newProduct, image: img})}
                          className={`cursor-pointer border-2 rounded p-1 ${newProduct.image === img ? 'border-blue-500' : 'border-gray-200'}`}
                        >
                          <img 
                            src={img}
                            alt={`Product image ${index}`}
                            className="w-full h-24 object-cover rounded"
                          />
                        </div>
                      ))}
                    </div>
                    <p className="text-xs text-gray-500 mt-1">Click on an image to select it</p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Input 
                      id="description" 
                      value={newProduct.description}
                      onChange={(e) => setNewProduct({...newProduct, description: e.target.value})}
                      placeholder="Enter product description"
                    />
                  </div>
                  <Button onClick={handleAddProduct} disabled={isLoading} className="w-full">
                    <Plus className="h-4 w-4 mr-1" />
                    Add Product
                  </Button>
                </div>
              </CardContent>
            </Card>
            
            <Button onClick={handleSaveChanges} disabled={isLoading} className="w-full">
              {isLoading ? "Saving..." : "Save All Changes"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default StoreDashboard;
