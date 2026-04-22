import React from 'react';
import { useNavigate } from 'react-router-dom';
import { usePOS } from '../context/POSContext';
import '../styles/DashboardPage.css';

export default function DashboardPage() {
  const navigate = useNavigate();
  const { currentUser } = usePOS();

  return (
    <div className="dashboard-container">
      <h1>Dashboard</h1>
      <div className="dashboard-grid">
        <button onClick={() => navigate('/pos')} className="dashboard-card">
          <h3>Penjualan</h3>
          <p>Buat transaksi penjualan baru</p>
        </button>
        
        <button onClick={() => navigate('/products')} className="dashboard-card">
          <h3>Produk</h3>
          <p>Kelola produk dan stok</p>
        </button>
        
        <button onClick={() => navigate('/customers')} className="dashboard-card">
          <h3>Pelanggan</h3>
          <p>Manajemen pelanggan</p>
        </button>
        
        <button onClick={() => navigate('/inventory')} className="dashboard-card">
          <h3>Inventori</h3>
          <p>Kelola stok dan HPP</p>
        </button>
        
        <button onClick={() => navigate('/reports')} className="dashboard-card">
          <h3>Laporan</h3>
          <p>Laporan keuangan dan penjualan</p>
        </button>
      </div>
    </div>
  );
}
