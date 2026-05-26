import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './AdminDashboard.css';
import { Button } from '../components/Button';
import { Modal } from '../components/Modal';
import { useStore } from '../store/store';

export const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const {
    isAdminLoggedIn,
    logoutAdmin,
    getReservations,
    updateReservation,
    deleteReservation,
    menuItems,
    updateMenuItem,
    deleteMenuItem,
    addMenuItem,
  } = useStore();

  const [activeTab, setActiveTab] = useState<'reservations' | 'menu' | 'availability'>('reservations');
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState<'delete' | 'edit' | 'add'>('delete');
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [menuForm, setMenuForm] = useState({
    name: '',
    description: '',
    price: 0,
    category: 'mains' as const,
    available: true,
  });

  React.useEffect(() => {
    if (!isAdminLoggedIn) {
      navigate('/admin-login');
    }
  }, [isAdminLoggedIn, navigate]);

  const handleLogout = () => {
    logoutAdmin();
    navigate('/');
  };

  const handleDeleteReservation = (id: string) => {
    deleteReservation(id);
    setShowModal(false);
  };

  const handleConfirmReservation = (id: string) => {
    updateReservation(id, { status: 'confirmed' });
  };

  const handleDeleteMenuItem = (id: string) => {
    deleteMenuItem(id);
    setShowModal(false);
  };

  const handleUpdateMenuStatus = (id: string, available: boolean) => {
    updateMenuItem(id, { available });
  };

  const handleAddMenuItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!menuForm.name || !menuForm.description) return;
    addMenuItem({
      ...menuForm,
      image: `https://images.unsplash.com/photo-${Date.now() % 1000000}?w=400`,
    });
    setMenuForm({
      name: '',
      description: '',
      price: 0,
      category: 'mains',
      available: true,
    });
    setShowModal(false);
  };

  const reservations = getReservations();

  return (
    <div className="admin-dashboard">
      {/* Admin Header */}
      <header className="admin-header">
        <div className="admin-header-content">
          <div className="admin-title">
            <h1>Admin Dashboard</h1>
            <p>Nanu's Spot Management System</p>
          </div>
          <Button variant="danger" size="medium" onClick={handleLogout}>
            Logout
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <div className="admin-container">
        {/* Tab Navigation */}
        <div className="admin-tabs">
          {['reservations', 'menu', 'availability'].map((tab) => (
            <button
              key={tab}
              className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab as any)}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Reservations Tab */}
        {activeTab === 'reservations' && (
          <div className="admin-content">
            <div className="content-header">
              <h2>Reservations</h2>
              <p className="content-subtitle">Total: {reservations.length}</p>
            </div>

            {reservations.length > 0 ? (
              <div className="reservations-table-container">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Date & Time</th>
                      <th>Guests</th>
                      <th>Type</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {reservations.map((res) => (
                      <tr key={res.id}>
                        <td>{res.name}</td>
                        <td>{res.email}</td>
                        <td>{res.date} at {res.time}</td>
                        <td>{res.guests}</td>
                        <td className="capitalize">{res.tableType}</td>
                        <td>
                          <span className={`status-badge status-${res.status}`}>
                            {res.status.toUpperCase()}
                          </span>
                        </td>
                        <td className="action-buttons">
                          {res.status === 'pending' && (
                            <button
                              className="action-btn confirm"
                              onClick={() => handleConfirmReservation(res.id)}
                              title="Confirm"
                            >
                              ✓
                            </button>
                          )}
                          <button
                            className="action-btn delete"
                            onClick={() => {
                              setSelectedItem(res);
                              setModalType('delete');
                              setShowModal(true);
                            }}
                            title="Delete"
                          >
                            🗑
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="empty-state">
                <p>No reservations yet</p>
              </div>
            )}
          </div>
        )}

        {/* Menu Tab */}
        {activeTab === 'menu' && (
          <div className="admin-content">
            <div className="content-header">
              <h2>Menu Management</h2>
              <Button
                variant="primary"
                size="small"
                onClick={() => {
                  setModalType('add');
                  setShowModal(true);
                }}
              >
                + Add Item
              </Button>
            </div>

            <div className="menu-items-grid">
              {menuItems.map((item) => (
                <div key={item.id} className="menu-admin-card">
                  <div className="card-image">
                    <img src={item.image} alt={item.name} />
                  </div>
                  <div className="card-content">
                    <h3>{item.name}</h3>
                    <p className="description">{item.description}</p>
                    <div className="card-footer">
                      <span className="price">${item.price}</span>
                      <span className={`category-tag ${item.category}`}>
                        {item.category}
                      </span>
                    </div>
                    <div className="availability-toggle">
                      <label>
                        <input
                          type="checkbox"
                          checked={item.available}
                          onChange={(e) => handleUpdateMenuStatus(item.id, e.target.checked)}
                        />
                        Available
                      </label>
                    </div>
                    <button
                      className="delete-btn"
                      onClick={() => {
                        setSelectedItem(item);
                        setModalType('delete');
                        setShowModal(true);
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Availability Tab */}
        {activeTab === 'availability' && (
          <div className="admin-content">
            <div className="content-header">
              <h2>Table Availability</h2>
            </div>
            <div className="availability-info">
              <p>Availability management features coming soon...</p>
              <p>You can manage table and lounge seat availability here</p>
            </div>
          </div>
        )}
      </div>

      {/* Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={
          modalType === 'delete'
            ? 'Confirm Delete'
            : modalType === 'add'
            ? 'Add Menu Item'
            : 'Edit Item'
        }
        size="medium"
      >
        {modalType === 'delete' && (
          <div className="modal-content">
            <p>Are you sure you want to delete this item?</p>
            <div className="modal-buttons">
              <Button
                variant="danger"
                size="medium"
                onClick={() => {
                  if (selectedItem.id) {
                    if (selectedItem.email) {
                      handleDeleteReservation(selectedItem.id);
                    } else {
                      handleDeleteMenuItem(selectedItem.id);
                    }
                  }
                }}
              >
                Delete
              </Button>
              <Button
                variant="secondary"
                size="medium"
                onClick={() => setShowModal(false)}
              >
                Cancel
              </Button>
            </div>
          </div>
        )}

        {modalType === 'add' && (
          <form onSubmit={handleAddMenuItem} className="modal-form">
            <div className="form-group">
              <label>Name</label>
              <input
                type="text"
                value={menuForm.name}
                onChange={(e) => setMenuForm({ ...menuForm, name: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>Description</label>
              <textarea
                value={menuForm.description}
                onChange={(e) => setMenuForm({ ...menuForm, description: e.target.value })}
                required
              />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Price</label>
                <input
                  type="number"
                  value={menuForm.price}
                  onChange={(e) => setMenuForm({ ...menuForm, price: parseFloat(e.target.value) })}
                  step="0.01"
                  required
                />
              </div>
              <div className="form-group">
                <label>Category</label>
                <select
                  value={menuForm.category}
                  onChange={(e) => setMenuForm({ ...menuForm, category: e.target.value as any })}
                >
                  <option value="appetizers">Appetizers</option>
                  <option value="mains">Mains</option>
                  <option value="desserts">Desserts</option>
                  <option value="drinks">Drinks</option>
                </select>
              </div>
            </div>
            <div className="form-buttons">
              <Button type="submit" variant="primary" size="medium">
                Add Item
              </Button>
              <Button
                type="button"
                variant="secondary"
                size="medium"
                onClick={() => setShowModal(false)}
              >
                Cancel
              </Button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
};
