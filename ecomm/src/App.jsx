
import React, { useState, useEffect } from "react";
import "./App.css";

function App() {

  // 1. State variables
  const [products, setProducts] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    price: "",
    description: "",
    category: "",
    imageUrl: "",
    stock: ""
  });

  const [editIndex, setEditIndex] = useState(null);


  // 2. Load products from localStorage
  useEffect(() => {
    const savedProducts = JSON.parse(
      localStorage.getItem("products")
    );

    if (savedProducts) {
      setProducts(savedProducts);
    }
  }, []);


  // 3. Save products to localStorage
  useEffect(() => {
    localStorage.setItem(
      "products",
      JSON.stringify(products)
    );
  }, [products]);


  // 4. Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };


  // 5. Add or Update product
  const handleSubmit = (e) => {
    e.preventDefault();

    if (editIndex === null) {

      // Add new product
      setProducts([...products, {
        ...formData,
        price: Number(formData.price),
        stock: Number(formData.stock)
      }]);

    } else {

      // Update existing product
      const updatedProducts = [...products];

      updatedProducts[editIndex] = {
        ...formData,
        price: Number(formData.price),
        stock: Number(formData.stock)
      };

      setProducts(updatedProducts);
      setEditIndex(null);
    }

    // Clear form
    setFormData({
      name: "",
      price: "",
      description: "",
      category: "",
      imageUrl: "",
      stock: ""
    });
  };


  // 6. Edit product
  const handleEdit = (index) => {
    setFormData(products[index]);
    setEditIndex(index);
  };


  // 7. Delete product
  const handleDelete = (index) => {
    const updatedProducts = products.filter(
      (_, i) => i !== index
    );

    setProducts(updatedProducts);

    if (editIndex === index) {
      setEditIndex(null);
      setFormData({
        name: "",
        price: "",
        description: "",
        category: "",
        imageUrl: "",
        stock: ""
      });
    } else if (editIndex !== null && editIndex > index) {
      setEditIndex(editIndex - 1);
    }
  };


  // 8. Cancel editing
  const handleCancel = () => {
    setEditIndex(null);

    setFormData({
      name: "",
      price: "",
      description: "",
      category: "",
      imageUrl: "",
      stock: ""
    });
  };


  return (
    <div className="container">

      <h1>E-Commerce Seller Dashboard</h1>

      {/* PRODUCT FORM */}

      <div className="form-container">

        <h2>{editIndex === null ? "Add Product" : "Edit Product"}</h2>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Product Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="price"
            placeholder="Price"
            value={formData.price}
            onChange={handleChange}
            min="0"
            required
          />

          <textarea
            name="description"
            placeholder="Product Description"
            value={formData.description}
            onChange={handleChange}
            required
          />

          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option value="">Select Category</option>
            <option value="Clothing">Clothing</option>
            <option value="Electronics">Electronics</option>
            <option value="Footwear">Footwear</option>
            <option value="Accessories">Accessories</option>
            <option value="Other">Other</option>
          </select>

          <input
            type="url"
            name="imageUrl"
            placeholder="Image URL"
            value={formData.imageUrl}
            onChange={handleChange}
          />

          <input
            type="number"
            name="stock"
            placeholder="Stock Quantity"
            value={formData.stock}
            onChange={handleChange}
            min="0"
            required
          />

          <button type="submit">
            {editIndex === null ? "Add Product" : "Update Product"}
          </button>

          {editIndex !== null && (
            <button type="button" onClick={handleCancel}>
              Cancel Edit
            </button>
          )}

        </form>
      </div>


      {/* PRODUCT TABLE */}

      <div className="table-container">

        <h2>Product List</h2>

        <table>

          <thead>
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Price</th>
              <th>Description</th>
              <th>Category</th>
              <th>Stock</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>

            {products.length === 0 ? (

              <tr>
                <td colSpan="7">No Products Available</td>
              </tr>

            ) : (

              products.map((product, index) => (

                <tr key={index}>

                  <td>
                    {product.imageUrl && (
                      <img
                        src={product.imageUrl}
                        alt={product.name}
                        width="50"
                      />
                    )}
                  </td>

                  <td>{product.name}</td>

                  <td>₹{product.price}</td>

                  <td>{product.description}</td>

                  <td>{product.category}</td>

                  <td>{product.stock}</td>

                  <td>
                    <button onClick={() => handleEdit(index)}>
                      Edit
                    </button>

                    <button onClick={() => handleDelete(index)}>
                      Delete
                    </button>
                  </td>

                </tr>

              ))

            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default App;
