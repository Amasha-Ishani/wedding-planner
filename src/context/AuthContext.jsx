import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

const ADMIN_USER = { username: "admin", password: "admin123", role: "admin" };

const INITIAL_CUSTOMERS = [
  { id: 1, name: "Your Name", email: "your@gmail.com", password: "your_password", phone: "your_phone_number" },
];

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [customers, setCustomers] = useState(INITIAL_CUSTOMERS);
  const [bookings, setBookings] = useState([
    { id: 1, customerId: 1, customerName: "Nimasha Perera", email: "nimasha@gmail.com", phone: "0771234567", date: "2026-08-15", guests: 150, package: "Premium", status: "pending", createdAt: "2026-06-01" },
    { id: 2, customerId: 2, customerName: "Kasun Silva", email: "kasun@gmail.com", phone: "0779876543", date: "2026-09-20", guests: 200, package: "Luxury", status: "approved", createdAt: "2026-06-02" },
  ]);
  const [messages, setMessages] = useState([
    { id: 1, name: "Sachini Fernando", email: "sachini@gmail.com", message: "I would like to know more about your Premium package.", createdAt: "2026-06-01", read: false },
    { id: 2, name: "Roshan Jayawardena", email: "roshan@gmail.com", message: "Can you arrange an outdoor ceremony?", createdAt: "2026-06-02", read: true },
  ]);

  const loginAdmin = (username, password) => {
    if (username === ADMIN_USER.username && password === ADMIN_USER.password) {
      setCurrentUser({ ...ADMIN_USER });
      return true;
    }
    return false;
  };

  const loginCustomer = (email, password) => {
    const customer = customers.find(c => c.email === email && c.password === password);
    if (customer) {
      setCurrentUser({ ...customer, role: "customer" });
      return true;
    }
    return false;
  };

  const registerCustomer = (name, email, password, phone) => {
    const exists = customers.find(c => c.email === email);
    if (exists) return false;
    const newCustomer = { id: Date.now(), name, email, password, phone };
    setCustomers(prev => [...prev, newCustomer]);
    setCurrentUser({ ...newCustomer, role: "customer" });
    return true;
  };

  const logout = () => setCurrentUser(null);

  const addBooking = (booking) => {
    const newBooking = {
      ...booking,
      id: Date.now(),
      customerId: currentUser.id,
      customerName: currentUser.name,
      email: currentUser.email,
      status: "pending",
      createdAt: new Date().toISOString().split("T")[0],
    };
    setBookings(prev => [...prev, newBooking]);
    return true;
  };

  const updateBookingStatus = (id, status) => {
    setBookings(prev => prev.map(b => b.id === id ? { ...b, status } : b));
  };
const cancelBooking = (id) => {
  setBookings(prev => prev.filter(b => b.id !== id));
};

  const addMessage = (name, email, message) => {
    setMessages(prev => [...prev, { id: Date.now(), name, email, message, createdAt: new Date().toISOString().split("T")[0], read: false }]);
  };

  const markMessageRead = (id) => {
    setMessages(prev => prev.map(m => m.id === id ? { ...m, read: true } : m));
  };

  const getCustomerBookings = () => {
    if (!currentUser) return [];
    return bookings.filter(b => b.customerId === currentUser.id);
  };

  return (
    <AuthContext.Provider value={{
      currentUser, customers, bookings, messages,
      loginAdmin, loginCustomer, registerCustomer, logout,
      addBooking, updateBookingStatus, addMessage, markMessageRead,
      getCustomerBookings,
      cancelBooking,
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);