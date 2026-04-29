import { createContext, useEffect, useState } from "react";
import { products } from "../assets/assets";
import { toast } from "react-toastify";

 export const ShopContext = createContext();

 const ShopContextProvider = (props)=>{

    const currency = '$';
    const delivery_fee = 10;
    const ADMIN_EMAIL = 'admin@admin.com'; // Fixed admin email
    const [search,setSearch] = useState('');
    const [showSearch,setShowSearch] = useState(false);
    const [cartItems,setCartItems] = useState({});
    const [user, setUser] = useState(null);
    const [isAdmin, setIsAdmin] = useState(false);
    const [favourites, setFavourites] = useState([]);
    const [allProducts, setAllProducts] = useState(products);
  


    const addToCart = async (itemId,size) =>{
        if (!size) {
            toast.error("Please select a size");
            return;
        }

        let cartData = structuredClone(cartItems);

        if (cartData[itemId]) {
            if (cartData[itemId][size]) {
             cartData[itemId][size] += 1;   
            }
            else{
                cartData[itemId][size] = 1
            }
        }
        else{
            cartData[itemId] = {};
            cartData[itemId][size] = 1;
        }
        setCartItems(cartData);
        toast.success("Item added to cart!");
    }

    const removeFromCart = (itemId, size) => {
        let cartData = structuredClone(cartItems);
        if (cartData[itemId] && cartData[itemId][size]) {
            delete cartData[itemId][size];
            if (Object.keys(cartData[itemId]).length === 0) {
                delete cartData[itemId];
            }
            setCartItems(cartData);
            toast.success("Item removed from cart");
        }
    }

    const updateCartItemCount = (itemId, size, newAmount) => {
        if (newAmount <= 0) {
            removeFromCart(itemId, size);
            return;
        }
        let cartData = structuredClone(cartItems);
        if (cartData[itemId] && cartData[itemId][size]) {
            cartData[itemId][size] = newAmount;
            setCartItems(cartData);
        }
    }

    const getTotalCartAmount = () => {
        let totalAmount = 0;
        for (const item in cartItems) {
            const product = products.find((product) => product._id === item);
            if (product) {
                for (const size in cartItems[item]) {
                    totalAmount += product.price * cartItems[item][size];
                }
            }
        }
        return totalAmount;
    }

    const getTotalCartItems = () => {
        let totalItems = 0;
        for (const item in cartItems) {
            for (const size in cartItems[item]) {
                totalItems += cartItems[item][size];
            }
        }
        return totalItems;
    }

    useEffect(()=>{
        // Save cart to localStorage
        localStorage.setItem('cartItems', JSON.stringify(cartItems));
    },[cartItems])

    // Authentication functions
    const signup = (email, password, name, phone) => {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        
        // Check if user already exists
        if (users.find(u => u.email === email)) {
            toast.error('User already exists with this email');
            return false;
        }

        const newUser = {
            id: `user_${Date.now()}`,
            email,
            password, // In production, hash this password
            name,
            phone,
            createdAt: new Date().toISOString()
        };

        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));
        
        setUser(newUser);
        localStorage.setItem('currentUser', JSON.stringify(newUser));
        toast.success('Account created successfully!');
        return true;
    };

    const login = (email, password) => {
        // Check if admin email
        if (email === ADMIN_EMAIL) {
            // For admin, we'll use a simple password check (in production, use proper auth)
            if (password === 'admin123' || password === 'admin') {
                const adminUser = {
                    id: 'admin',
                    email: ADMIN_EMAIL,
                    name: 'Admin',
                    isAdmin: true
                };
                setUser(adminUser);
                setIsAdmin(true);
                localStorage.setItem('currentUser', JSON.stringify(adminUser));
                toast.success('Admin logged in successfully!');
                return { success: true, isAdmin: true };
            } else {
                toast.error('Invalid admin credentials');
                return { success: false, isAdmin: false };
            }
        }

        // Regular user login
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const foundUser = users.find(u => u.email === email && u.password === password);
        
        if (foundUser) {
            // Check if user is blocked
            if (foundUser.blocked) {
                toast.error('Your account has been blocked. Please contact support.');
                return { success: false, isAdmin: false };
            }
            
            setUser(foundUser);
            setIsAdmin(false);
            localStorage.setItem('currentUser', JSON.stringify(foundUser));
            toast.success('Logged in successfully!');
            return { success: true, isAdmin: false };
        } else {
            toast.error('Invalid email or password');
            return { success: false, isAdmin: false };
        }
    };

    const logout = () => {
        setUser(null);
        setIsAdmin(false);
        localStorage.removeItem('currentUser');
        toast.success('Logged out successfully');
    };

    // Favourites functions
    const addToFavourites = (productId) => {
        if (!user) {
            toast.error('Please login to add favourites');
            return;
        }
        
        if (favourites.includes(productId)) {
            toast.info('Product already in favourites');
            return;
        }
        
        const newFavourites = [...favourites, productId];
        setFavourites(newFavourites);
        toast.success('Added to favourites!');
    };

    const removeFromFavourites = (productId) => {
        const newFavourites = favourites.filter(id => id !== productId);
        setFavourites(newFavourites);
        toast.success('Removed from favourites');
    };

    const isFavourite = (productId) => {
        return favourites.includes(productId);
    };

    // Load user and favourites from localStorage on mount
    useEffect(() => {
        const savedCart = localStorage.getItem('cartItems');
        if (savedCart) {
            try {
                setCartItems(JSON.parse(savedCart));
            } catch (e) {
                console.error('Error loading cart from localStorage', e);
            }
        }

        // Load user
        const savedUser = localStorage.getItem('currentUser');
        if (savedUser) {
            try {
                const userData = JSON.parse(savedUser);
                setUser(userData);
                setIsAdmin(userData.isAdmin || userData.email === ADMIN_EMAIL);
                
                // Load user-specific favourites
                if (!userData.isAdmin) {
                    const userFavourites = localStorage.getItem(`favourites_${userData.id}`);
                    if (userFavourites) {
                        setFavourites(JSON.parse(userFavourites));
                    }
                }
            } catch (e) {
                console.error('Error loading user from localStorage', e);
            }
        }
    }, []);

    // Save favourites when they change
    useEffect(() => {
        if (user) {
            localStorage.setItem(`favourites_${user.id}`, JSON.stringify(favourites));
        }
    }, [favourites, user]);

    // Load products from localStorage on mount
    useEffect(() => {
        const savedProducts = localStorage.getItem('adminProducts');
        if (savedProducts) {
            try {
                setAllProducts(JSON.parse(savedProducts));
            } catch (e) {
                console.error('Error loading products from localStorage', e);
            }
        }
    }, []);

    // Save products when they change
    useEffect(() => {
        localStorage.setItem('adminProducts', JSON.stringify(allProducts));
    }, [allProducts]);

    // Admin: Product Management Functions
    const addProduct = (productData) => {
        const newProduct = {
            _id: `product_${Date.now()}`,
            ...productData,
            date: Date.now(),
            bestseller: productData.bestseller || false
        };
        setAllProducts([...allProducts, newProduct]);
        toast.success('Product added successfully!');
        return newProduct;
    };

    const updateProduct = (productId, updatedData) => {
        const updatedProducts = allProducts.map(p => 
            p._id === productId ? { ...p, ...updatedData } : p
        );
        setAllProducts(updatedProducts);
        toast.success('Product updated successfully!');
    };

    const deleteProduct = (productId) => {
        const filteredProducts = allProducts.filter(p => p._id !== productId);
        setAllProducts(filteredProducts);
        toast.success('Product deleted successfully!');
    };

    // Admin: User Management Functions
    const getAllUsers = () => {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        return users;
    };

    const blockUser = (userId) => {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const updatedUsers = users.map(u => 
            u.id === userId ? { ...u, blocked: true } : u
        );
        localStorage.setItem('users', JSON.stringify(updatedUsers));
        toast.success('User blocked successfully!');
    };

    const unblockUser = (userId) => {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const updatedUsers = users.map(u => 
            u.id === userId ? { ...u, blocked: false } : u
        );
        localStorage.setItem('users', JSON.stringify(updatedUsers));
        toast.success('User unblocked successfully!');
    };

    const deleteUser = (userId) => {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const filteredUsers = users.filter(u => u.id !== userId);
        localStorage.setItem('users', JSON.stringify(filteredUsers));
        toast.success('User deleted successfully!');
    };


    const value = {
          products: allProducts, currency, delivery_fee,
          search, setSearch, showSearch, setShowSearch,
          cartItems, addToCart, removeFromCart, updateCartItemCount,
          getTotalCartAmount, getTotalCartItems,
          user, signup, login, logout, isAdmin,
          favourites, addToFavourites, removeFromFavourites, isFavourite,
          // Admin functions
          addProduct, updateProduct, deleteProduct,
          getAllUsers, blockUser, unblockUser, deleteUser
    }

    return (
        <ShopContext.Provider value={value}>
            {props.children}
        </ShopContext.Provider>
    )
      
 }

 export default ShopContextProvider;