import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, 
  Tooltip, Legend, ResponsiveContainer 
} from 'recharts';

function App() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch data from Flask API
  useEffect(() => {
    axios.get('http://localhost:5000/api/revenue-by-category')
      .then(response => {
        setData(response.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching data:", err);
        setError("Could not connect to the database. Make sure Flask is running!");
        setLoading(false);
      });
  }, []);

  return (
    <div style={{ padding: '40px', fontFamily: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif', backgroundColor: '#f4f7f6', minHeight: '100vh' }}>
      <header style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1 style={{ color: '#2c3e50' }}>Retail Business Insights</h1>
        <p style={{ color: '#7f8c8d' }}>Live Revenue Data from MySQL Database</p>
      </header>

      {loading ? (
        <div style={{ textAlign: 'center' }}>
          <h3>Connecting to MySQL...</h3>
        </div>
      ) : error ? (
        <div style={{ color: 'red', textAlign: 'center', padding: '20px', border: '1px solid red', borderRadius: '8px' }}>
          {error}
        </div>
      ) : (
        <div style={{ 
          backgroundColor: '#fff', 
          padding: '30px', 
          borderRadius: '12px', 
          boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
          maxWidth: '900px',
          margin: '0 auto'
        }}>
          <h2 style={{ fontSize: '1.2rem', marginBottom: '20px', color: '#34495e' }}>Revenue Breakdown by Category</h2>
          
          <div style={{ width: '100%', height: 400 }}>
            <ResponsiveContainer>
              <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="category" />
                <YAxis tickFormatter={(value) => `$${value}`} />
                <Tooltip 
                  formatter={(value) => [`$${value.toFixed(2)}`, 'Total Revenue']}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.15)' }}
                />
                <Legend />
                <Bar 
                  dataKey="revenue" 
                  fill="#4f46e5" 
                  radius={[6, 6, 0, 0]} 
                  barSize={60}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
      
      <footer style={{ textAlign: 'center', marginTop: '40px', color: '#bdc3c7', fontSize: '0.9rem' }}>
        Built with React, Flask, and MySQL
      </footer>
    </div>
  );
}

export default App;