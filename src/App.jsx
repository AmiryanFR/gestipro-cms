import React, { useState, useEffect } from 'react';
import { 
  Edit, Eye, Plus, Trash2, ChevronLeft, ChevronRight, ArrowLeft, 
  Building2, Briefcase, Calendar, Scissors, MapPin, User, 
  Image as ImageIcon, Home, FileText, Check, X, AlertTriangle 
} from 'lucide-react';
import { initialMenuItems, initialCustomPages, initialClients } from './initialData';

const STOCK_IMAGES = [
  { url: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1200&q=80', label: 'Collier Or et Diamant' },
  { url: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1200&q=80', label: 'Buste de présentation' },
  { url: 'https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=1200&q=80', label: 'Boucles d\'Oreilles' },
  { url: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=1200&q=80', label: 'Bracelet Turquoise' },
  { url: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=1200&q=80', label: 'Bracelet martelé' },
  { url: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1200&q=80', label: 'Bague sertie' },
  { url: 'https://images.unsplash.com/photo-1588444839799-eb6cd27e38b2?auto=format&fit=crop&w=1200&q=80', label: 'Saphir taillé' },
  { url: 'https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?auto=format&fit=crop&w=1200&q=80', label: 'Atelier de création' }
];

function App() {
  // Load data from LocalStorage or use initial data
  const [menuItems, setMenuItems] = useState(() => {
    const saved = localStorage.getItem('gestipro_menu');
    return saved ? JSON.parse(saved) : initialMenuItems;
  });

  const [customPages, setCustomPages] = useState(() => {
    const saved = localStorage.getItem('gestipro_pages');
    return saved ? JSON.parse(saved) : initialCustomPages;
  });

  const [clients, setClients] = useState(() => {
    const saved = localStorage.getItem('gestipro_clients');
    return saved ? JSON.parse(saved) : initialClients;
  });

  // UI state
  const [isEditMode, setIsEditMode] = useState(false);
  const [currentPage, setCurrentPage] = useState('home'); // 'home', 'clients', or custom page ID
  
  // Drilling navigation state
  const [selectedClientId, setSelectedClientId] = useState(null);
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  
  // Carousel active image index
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  // Form states (Admin)
  const [showAddClientForm, setShowAddClientForm] = useState(false);
  const [newClientName, setNewClientName] = useState('');
  const [newClientSector, setNewClientSector] = useState('');

  const [showAddOrderForm, setShowAddOrderForm] = useState(false);
  const [newOrderTitle, setNewOrderTitle] = useState('');
  const [newOrderBudget, setNewOrderBudget] = useState(''); // Serves as 'Matériaux'
  const [newOrderDate, setNewOrderDate] = useState(new Date().toISOString().split('T')[0]); // Serves as 'Date de création'
  const [newOrderManager, setNewOrderManager] = useState(''); // Serves as 'Temps de travail'
  const [newOrderAddress, setNewOrderAddress] = useState(''); // Serves as 'Taille/Dimensions'
  const [newOrderDescription, setNewOrderDescription] = useState(''); // Serves as 'Instructions de fabrication'

  const [showAddImageForm, setShowAddImageForm] = useState(false);
  const [newImageUrl, setNewImageUrl] = useState('');
  const [newImageCaption, setNewImageCaption] = useState('');

  // Sync to LocalStorage on updates
  useEffect(() => {
    localStorage.setItem('gestipro_menu', JSON.stringify(menuItems));
  }, [menuItems]);

  useEffect(() => {
    localStorage.setItem('gestipro_pages', JSON.stringify(customPages));
  }, [customPages]);

  useEffect(() => {
    localStorage.setItem('gestipro_clients', JSON.stringify(clients));
  }, [clients]);

  // Toggle Edit Mode
  useEffect(() => {
    if (isEditMode) {
      document.body.classList.add('editing-active');
    } else {
      document.body.classList.remove('editing-active');
    }
  }, [isEditMode]);

  // Helpers to retrieve currently selected client & order
  const activeClient = clients.find(c => c.id === selectedClientId);
  const activeOrder = activeClient?.orders?.find(o => o.id === selectedOrderId);

  // Dynamic statistics calculations
  const totalClientsCount = clients.length;
  const totalModelsCount = clients.reduce((sum, c) => sum + (c.orders?.length || 0), 0);
  const totalImagesCount = clients.reduce((sum, c) => {
    return sum + (c.orders?.reduce((orderSum, o) => {
      return orderSum + (o.images?.length || 0);
    }, 0) || 0);
  }, 0);

  // ----------------------------------------------------
  // MENU OPERATIONS (EDIT MODE)
  // ----------------------------------------------------
  const handleAddMenuItem = () => {
    const id = `page_${Date.now()}`;
    const newPageLabel = `Nouveau Menu`;
    
    // Add to menu items
    const newItems = [...menuItems, { id, label: newPageLabel, type: 'custom' }];
    setMenuItems(newItems);
    
    // Add to custom pages content
    setCustomPages(prev => ({
      ...prev,
      [id]: {
        title: `Titre de la nouvelle page`,
        content: `<p>Écrivez le contenu de votre page ici en mode édition...</p>`
      }
    }));
    
    // Auto-navigate to the new page
    setCurrentPage(id);
  };

  const handleUpdateMenuItemLabel = (id, newLabel) => {
    setMenuItems(prev => prev.map(item => item.id === id ? { ...item, label: newLabel } : item));
  };

  const handleDeleteMenuItem = (id, e) => {
    e.stopPropagation(); // Avoid switching tabs when deleting
    if (confirm('Voulez-vous vraiment supprimer cet onglet de menu et sa page associée ?')) {
      setMenuItems(prev => prev.filter(item => item.id !== id));
      setCustomPages(prev => {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      });
      if (currentPage === id) {
        setCurrentPage('home');
      }
    }
  };

  // ----------------------------------------------------
  // CLIENT OPERATIONS (EDIT MODE)
  // ----------------------------------------------------
  const handleAddClient = (e) => {
    e.preventDefault();
    if (!newClientName.trim()) return;

    const colors = [
      'from-blue-500 to-cyan-400',
      'from-emerald-500 to-teal-400',
      'from-amber-500 to-orange-400',
      'from-rose-500 to-pink-400',
      'from-violet-500 to-indigo-400'
    ];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    const newClient = {
      id: `c_${Date.now()}`,
      name: newClientName,
      sector: newClientSector || 'Secteur non défini',
      iconColor: randomColor,
      orders: []
    };

    setClients([...clients, newClient]);
    setNewClientName('');
    setNewClientSector('');
    setShowAddClientForm(false);
  };

  const handleUpdateClient = (clientId, field, value) => {
    setClients(prev => prev.map(c => c.id === clientId ? { ...c, [field]: value } : c));
  };

  const handleDeleteClient = (clientId, e) => {
    e.stopPropagation(); // Prevent entering the client view
    if (confirm('Voulez-vous vraiment supprimer ce client/boutique et tous ses modèles ?')) {
      setClients(prev => prev.filter(c => c.id !== clientId));
      if (selectedClientId === clientId) {
        setSelectedClientId(null);
        setSelectedOrderId(null);
      }
    }
  };

  // ----------------------------------------------------
  // MODEL OPERATIONS (EDIT MODE)
  // ----------------------------------------------------
  const handleAddOrder = (e) => {
    e.preventDefault();
    if (!newOrderTitle.trim()) return;

    const newOrder = {
      id: `m_${Date.now()}`,
      title: newOrderTitle,
      date: newOrderDate,
      status: 'Terminé',
      budget: newOrderBudget || 'Non spécifiés', // Materials
      manager: newOrderManager || 'Non spécifié', // Work time
      address: newOrderAddress || 'Non spécifiée', // Dimensions
      description: newOrderDescription || 'Aucune consigne de fabrication enregistrée.',
      images: []
    };

    setClients(prev => prev.map(c => {
      if (c.id === selectedClientId) {
        return {
          ...c,
          orders: [...(c.orders || []), newOrder]
        };
      }
      return c;
    }));

    setNewOrderTitle('');
    setNewOrderBudget('');
    setNewOrderDate(new Date().toISOString().split('T')[0]);
    setNewOrderManager('');
    setNewOrderAddress('');
    setNewOrderDescription('');
    setShowAddOrderForm(false);
  };

  const handleUpdateOrder = (orderId, field, value) => {
    setClients(prev => prev.map(c => {
      if (c.id === selectedClientId) {
        return {
          ...c,
          orders: c.orders.map(o => o.id === orderId ? { ...o, [field]: value } : o)
        };
      }
      return c;
    }));
  };

  const handleDeleteOrder = (orderId, e) => {
    e.stopPropagation();
    if (confirm('Voulez-vous vraiment supprimer ce modèle de bijou ?')) {
      setClients(prev => prev.map(c => {
        if (c.id === selectedClientId) {
          return {
            ...c,
            orders: c.orders.filter(o => o.id !== orderId)
          };
        }
        return c;
      }));
      if (selectedOrderId === orderId) {
        setSelectedOrderId(null);
      }
    }
  };

  // ----------------------------------------------------
  // IMAGES OPERATIONS (EDIT MODE)
  // ----------------------------------------------------
  const handleAddImage = (e) => {
    if (e) e.preventDefault();
    if (!newImageUrl.trim()) return;

    const newImage = {
      url: newImageUrl,
      caption: newImageCaption || 'Photo de référence'
    };

    setClients(prev => prev.map(c => {
      if (c.id === selectedClientId) {
        return {
          ...c,
          orders: c.orders.map(o => {
            if (o.id === selectedOrderId) {
              const updatedImages = [...(o.images || []), newImage];
              return { ...o, images: updatedImages };
            }
            return o;
          })
        };
      }
      return c;
    }));

    setNewImageUrl('');
    setNewImageCaption('');
    setShowAddImageForm(false);
    
    // Auto shift index to the new image
    const currentLength = activeOrder?.images?.length || 0;
    setActiveImageIndex(currentLength);
  };

  const handleDeleteImage = (index) => {
    if (confirm('Voulez-vous supprimer cette photo ?')) {
      setClients(prev => prev.map(c => {
        if (c.id === selectedClientId) {
          return {
            ...c,
            orders: c.orders.map(o => {
              if (o.id === selectedOrderId) {
                const copy = [...o.images];
                copy.splice(index, 1);
                return { ...o, images: copy };
              }
              return o;
            })
          };
        }
        return c;
      }));
      setActiveImageIndex(prev => Math.max(0, prev - 1));
    }
  };

  const handleUpdateImageCaption = (index, value) => {
    setClients(prev => prev.map(c => {
      if (c.id === selectedClientId) {
        return {
          ...c,
          orders: c.orders.map(o => {
            if (o.id === selectedOrderId) {
              const copy = [...o.images];
              copy[index] = { ...copy[index], caption: value };
              return { ...o, images: copy };
            }
            return o;
          })
        };
      }
      return c;
    }));
  };

  // ----------------------------------------------------
  // CUSTOM PAGES OPERATIONS (EDIT MODE)
  // ----------------------------------------------------
  const handleUpdateCustomPage = (pageId, field, value) => {
    setCustomPages(prev => ({
      ...prev,
      [pageId]: {
        ...prev[pageId],
        [field]: value
      }
    }));
  };

  return (
    <div className="app-container">
      {/* Top Banner when in Edit Mode */}
      {isEditMode && (
        <div className="edit-banner">
          <AlertTriangle size={16} /> Mode Édition Actif — Cliquez sur les textes et boutons pour modifier le journal de bijouterie
        </div>
      )}

      {/* Navigation Header */}
      <header className="header">
        <div className="nav-container">
          <div className="logo" onClick={() => { setCurrentPage('home'); setSelectedClientId(null); setSelectedOrderId(null); }} style={{ cursor: 'pointer' }}>
            <Building2 size={24} style={{ stroke: 'url(#logo-grad)' }} />
            Carnet Bijoux
            {/* SVG Gradient definition for logo */}
            <svg width="0" height="0" style={{ position: 'absolute' }}>
              <linearGradient id="logo-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#d97706" />
                <stop offset="100%" stopColor="#f59e0b" />
              </linearGradient>
            </svg>
          </div>

          <nav>
            <ul className="nav-links">
              {menuItems.map(item => (
                <li key={item.id} className="nav-item">
                  {isEditMode ? (
                    <div className="nav-item-edit-wrapper">
                      <input 
                        type="text" 
                        value={item.label} 
                        onChange={(e) => handleUpdateMenuItemLabel(item.id, e.target.value)}
                        className="inline-input"
                        style={{ width: '120px', fontSize: '0.95rem', fontWeight: 500 }}
                      />
                      {item.type === 'custom' && (
                        <button 
                          className="nav-delete-btn" 
                          onClick={(e) => handleDeleteMenuItem(item.id, e)}
                          title="Supprimer la page"
                        >
                          <X size={10} />
                        </button>
                      )}
                    </div>
                  ) : (
                    <button 
                      className={`nav-btn ${currentPage === item.id ? 'active' : ''}`}
                      onClick={() => {
                        setCurrentPage(item.id);
                        if (item.type === 'clients') {
                          setSelectedClientId(null);
                          setSelectedOrderId(null);
                        }
                      }}
                    >
                      {item.label}
                    </button>
                  )}
                </li>
              ))}
              
              {/* Add menu button in Edit Mode */}
              {isEditMode && (
                <li>
                  <button className="nav-add-btn" onClick={handleAddMenuItem}>
                    <Plus size={14} style={{ marginRight: '4px', display: 'inline' }} /> Page
                  </button>
                </li>
              )}
            </ul>
          </nav>
        </div>
      </header>

      {/* Main Content Sections */}
      <main className="main-content">
        
        {/* ==========================================================================
           PAGE 1: HOME PAGE (JOURNAL DASHBOARD)
           ========================================================================== */}
        {currentPage === 'home' && (
          <div className="glass-panel" style={{ animationDelay: '0.1s' }}>
            <div className="hero-section">
              <h1>
                {isEditMode ? (
                  <input 
                    type="text" 
                    value={customPages.home_title_raw?.title || "Journal de Fabrication Bijouterie"} 
                    onChange={(e) => handleUpdateCustomPage('home_title_raw', 'title', e.target.value)}
                    className="inline-input"
                    style={{ textAlign: 'center', fontSize: '2.5rem', fontWeight: 800 }}
                  />
                ) : (
                  customPages.home_title_raw?.title || "Journal de Fabrication Bijouterie"
                )}
              </h1>
              <p className="hero-subtitle">
                {isEditMode ? (
                  <textarea 
                    value={customPages.home_subtitle_raw?.content || "Archive technique des modèles de bijoux réalisés. Consultez les fiches de montage, matériaux et photos de référence pour les reproduire fidèlement."} 
                    onChange={(e) => handleUpdateCustomPage('home_subtitle_raw', 'content', e.target.value)}
                    className="form-textarea"
                    style={{ textAlign: 'center', background: 'transparent', border: '1px dashed var(--color-amber)', color: 'var(--text-secondary)' }}
                  />
                ) : (
                  customPages.home_subtitle_raw?.content || "Archive technique des modèles de bijoux réalisés. Consultez les fiches de montage, matériaux et photos de référence pour les reproduire fidèlement."
                )}
              </p>
              
              <button className="btn btn-primary" onClick={() => { setCurrentPage('clients'); setSelectedClientId(null); }}>
                Accéder au Journal des Modèles
              </button>

              <div className="stats-grid">
                <div className="stat-card">
                  <div className="stat-number">{totalClientsCount}</div>
                  <div className="stat-label">Clients / Boutiques</div>
                </div>
                <div className="stat-card">
                  <div className="stat-number">{totalModelsCount}</div>
                  <div className="stat-label">Modèles Enregistrés</div>
                </div>
                <div className="stat-card">
                  <div className="stat-number">{totalImagesCount}</div>
                  <div className="stat-label">Photos Références</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ==========================================================================
           PAGE 2: CLIENTS & MODELS FLOW
           ========================================================================== */}
        {currentPage === 'clients' && (
          <div>
            {/* View Client Listing */}
            {selectedClientId === null && (
              <div className="glass-panel">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                  <div>
                    <h2>Registre des Clients & Boutiques</h2>
                    <p>Sélectionnez un client ou une boutique pour afficher son catalogue de modèles archivés.</p>
                  </div>
                  {isEditMode && (
                    <button className="btn btn-primary" onClick={() => setShowAddClientForm(!showAddClientForm)}>
                      <Plus size={16} /> Ajouter une Boutique / Client
                    </button>
                  )}
                </div>

                {/* Form to add client */}
                {isEditMode && showAddClientForm && (
                  <form onSubmit={handleAddClient} className="admin-card">
                    <div className="admin-title"><Building2 size={18} /> Nouveau Destinataire</div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                      <div className="form-group">
                        <label className="form-label">Nom de la boutique ou du client</label>
                        <input 
                          type="text" 
                          placeholder="Ex: Boutique Élégance" 
                          value={newClientName} 
                          onChange={(e) => setNewClientName(e.target.value)}
                          className="form-input" 
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Type / Gamme</label>
                        <input 
                          type="text" 
                          placeholder="Ex: Bijouterie Fine" 
                          value={newClientSector} 
                          onChange={(e) => setNewClientSector(e.target.value)}
                          className="form-input" 
                        />
                      </div>
                    </div>
                    <div className="form-actions">
                      <button type="button" className="btn btn-secondary" onClick={() => setShowAddClientForm(false)}>Annuler</button>
                      <button type="submit" className="btn btn-primary">Créer l'Entrée</button>
                    </div>
                  </form>
                )}

                {/* Client Grid */}
                <div className="client-grid">
                  {clients.map(client => (
                    <div 
                      key={client.id} 
                      className="client-card"
                      onClick={() => {
                        setSelectedClientId(client.id);
                        setSelectedOrderId(null);
                      }}
                    >
                      {/* Delete and Inline Editing Actions */}
                      {isEditMode && (
                        <div className="client-actions" onClick={e => e.stopPropagation()}>
                          <button 
                            className="btn-icon btn-icon-danger"
                            onClick={(e) => handleDeleteClient(client.id, e)}
                            title="Supprimer la boutique"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      )}

                      <div className="client-header">
                        <div className={`client-avatar bg-gradient-to-br ${client.iconColor || 'from-amber-500 to-yellow-500'}`} style={{ background: 'linear-gradient(135deg, #d97706, #fbbf24)' }}>
                          {client.name.charAt(0)}
                        </div>
                        <div className="client-info">
                          {isEditMode ? (
                            <div onClick={e => e.stopPropagation()} style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                              <input 
                                type="text" 
                                value={client.name} 
                                onChange={(e) => handleUpdateClient(client.id, 'name', e.target.value)}
                                className="inline-input"
                                style={{ fontWeight: 700, fontSize: '1.1rem' }}
                              />
                              <input 
                                type="text" 
                                value={client.sector} 
                                onChange={(e) => handleUpdateClient(client.id, 'sector', e.target.value)}
                                className="inline-input"
                                style={{ fontSize: '0.8rem', textTransform: 'uppercase' }}
                              />
                            </div>
                          ) : (
                            <>
                              <h3>{client.name}</h3>
                              <div className="client-sector">{client.sector}</div>
                            </>
                          )}
                        </div>
                      </div>

                      <div className="client-meta">
                        <span className="client-badge" style={{ color: '#fbbf24', background: 'rgba(217, 119, 6, 0.1)', borderColor: 'rgba(217, 119, 6, 0.2)' }}>
                          {(client.orders || []).length} Modèle{(client.orders || []).length > 1 ? 's' : ''}
                        </span>
                        <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Ouvrir →</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* View Client's Models List */}
            {selectedClientId !== null && selectedOrderId === null && (
              <div className="glass-panel">
                <span className="back-link" onClick={() => setSelectedClientId(null)}>
                  <ArrowLeft size={16} /> Retour à la liste des clients
                </span>

                <div className="orders-header-card">
                  <div>
                    <h2>{activeClient?.name}</h2>
                    <p style={{ margin: 0 }}>Gamme : <strong>{activeClient?.sector}</strong></p>
                  </div>
                  {isEditMode && (
                    <button className="btn btn-primary" onClick={() => setShowAddOrderForm(!showAddOrderForm)}>
                      <Plus size={16} /> Ajouter un Modèle
                    </button>
                  )}
                </div>

                {/* Form to add new model */}
                {isEditMode && showAddOrderForm && (
                  <form onSubmit={handleAddOrder} className="admin-card" style={{ marginBottom: '2rem' }}>
                    <div className="admin-title"><Briefcase size={18} /> Archiver un Nouveau Modèle pour {activeClient?.name}</div>
                    
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                      <div className="form-group">
                        <label className="form-label">Nom du Modèle / Bijou</label>
                        <input 
                          type="text" 
                          placeholder="Ex: Collier Goutte de Rosée" 
                          value={newOrderTitle} 
                          onChange={(e) => setNewOrderTitle(e.target.value)}
                          className="form-input" 
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Matériaux utilisés (ex: Or, Argent, Cabochon, Perles)</label>
                        <input 
                          type="text" 
                          placeholder="Ex: Or jaune 18k, Diamant poire 0.5ct" 
                          value={newOrderBudget} 
                          onChange={(e) => setNewOrderBudget(e.target.value)}
                          className="form-input" 
                        />
                      </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                      <div className="form-group">
                        <label className="form-label">Date de Création</label>
                        <input 
                          type="date" 
                          value={newOrderDate} 
                          onChange={(e) => setNewOrderDate(e.target.value)}
                          className="form-input" 
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Temps de fabrication (ex: 3 heures)</label>
                        <input 
                          type="text" 
                          placeholder="Ex: 5 heures" 
                          value={newOrderManager} 
                          onChange={(e) => setNewOrderManager(e.target.value)}
                          className="form-input" 
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Dimensions / Taille (ex: 42 cm, Taille 54)</label>
                        <input 
                          type="text" 
                          placeholder="Ex: 42 cm" 
                          value={newOrderAddress} 
                          onChange={(e) => setNewOrderAddress(e.target.value)}
                          className="form-input" 
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label className="form-label">Consignes de montage & Notes techniques</label>
                      <textarea 
                        rows="4" 
                        placeholder="Détaillez ici les étapes de soudure, d'assemblage ou de sertissage..." 
                        value={newOrderDescription} 
                        onChange={(e) => setNewOrderDescription(e.target.value)}
                        className="form-textarea"
                      />
                    </div>

                    <div className="form-actions">
                      <button type="button" className="btn btn-secondary" onClick={() => setShowAddOrderForm(false)}>Annuler</button>
                      <button type="submit" className="btn btn-primary">Enregistrer le Modèle</button>
                    </div>
                  </form>
                )}

                {/* Models List */}
                <div className="orders-list">
                  {(!activeClient?.orders || activeClient.orders.length === 0) ? (
                    <div style={{ textAlign: 'center', padding: '3rem 0', color: 'var(--text-muted)' }}>
                      Aucun modèle archivé pour ce client.
                    </div>
                  ) : (
                    activeClient.orders.map(order => (
                      <div 
                        key={order.id} 
                        className="order-item"
                        onClick={() => {
                          setSelectedOrderId(order.id);
                          setActiveImageIndex(0);
                        }}
                      >
                        <div className="order-main-info" style={{ flex: 1 }}>
                          {isEditMode ? (
                            <div onClick={e => e.stopPropagation()} style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                              <input 
                                type="text" 
                                value={order.title} 
                                onChange={(e) => handleUpdateOrder(order.id, 'title', e.target.value)}
                                className="inline-input"
                                style={{ fontWeight: 600, fontSize: '1.05rem', width: '300px' }}
                              />
                              <input 
                                type="text" 
                                value={order.budget} 
                                onChange={(e) => handleUpdateOrder(order.id, 'budget', e.target.value)}
                                className="inline-input"
                                style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', width: '300px' }}
                                placeholder="Matériaux"
                              />
                            </div>
                          ) : (
                            <>
                              <h3>{order.title}</h3>
                              <span style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>Matériaux : {order.budget}</span>
                            </>
                          )}
                        </div>

                        <div className="order-details-meta" onClick={e => e.stopPropagation()}>
                          {isEditMode ? (
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                              <input 
                                type="date" 
                                value={order.date} 
                                onChange={(e) => handleUpdateOrder(order.id, 'date', e.target.value)}
                                className="inline-input"
                                style={{ width: '130px' }}
                              />
                              <button 
                                className="btn-icon btn-icon-danger"
                                onClick={(e) => handleDeleteOrder(order.id, e)}
                                title="Supprimer le modèle"
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                          ) : (
                            <>
                              <span className="order-date">Date : {order.date}</span>
                              <span style={{ color: 'var(--text-muted)' }}>Ouvrir →</span>
                            </>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* View Specific Model Detail */}
            {selectedClientId !== null && selectedOrderId !== null && activeOrder && (
              <div className="glass-panel">
                <span className="back-link" onClick={() => setSelectedOrderId(null)}>
                  <ArrowLeft size={16} /> Retour au catalogue de {activeClient?.name}
                </span>

                <div className="orders-header-card" style={{ marginBottom: '1.5rem' }}>
                  <div>
                    <h2>
                      {isEditMode ? (
                        <input 
                          type="text" 
                          value={activeOrder.title} 
                          onChange={(e) => handleUpdateOrder(activeOrder.id, 'title', e.target.value)}
                          className="inline-input"
                          style={{ fontSize: '1.75rem', fontWeight: 700, width: '400px' }}
                        />
                      ) : (
                        activeOrder.title
                      )}
                    </h2>
                    <p style={{ margin: 0 }}>Référence Modèle : <strong>#{activeOrder.id}</strong></p>
                  </div>
                </div>

                <div className="order-detail-grid">
                  
                  {/* LEFT COLUMN: Gallery & Photos */}
                  <div>
                    <div className="gallery-container">
                      {/* Image Form overlay */}
                      {isEditMode && showAddImageForm && (
                        <div className="gallery-add-overlay">
                          <div className="gallery-add-box">
                            <div className="admin-title" style={{ justifyContent: 'space-between' }}>
                              <span><ImageIcon size={16} /> Ajouter une photo de référence</span>
                              <button type="button" onClick={() => setShowAddImageForm(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#fff' }}>
                                <X size={16} />
                              </button>
                            </div>
                            
                            {/* Stock Photo quick selectors */}
                            <div style={{ marginBottom: '1rem' }}>
                              <label className="form-label" style={{ marginBottom: '8px' }}>Sélection rapide d'image bijoux :</label>
                              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '6px' }}>
                                {STOCK_IMAGES.map((img, idx) => (
                                  <button
                                    key={idx}
                                    type="button"
                                    onClick={() => {
                                      setNewImageUrl(img.url);
                                      setNewImageCaption(img.label);
                                    }}
                                    style={{
                                      padding: '4px',
                                      background: 'rgba(255,255,255,0.05)',
                                      border: newImageUrl === img.url ? '2px solid var(--color-amber)' : '1px solid var(--border-glass)',
                                      borderRadius: '4px',
                                      cursor: 'pointer',
                                      height: '45px',
                                      overflow: 'hidden'
                                    }}
                                  >
                                    <img src={img.url} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '2px' }} />
                                  </button>
                                ))}
                              </div>
                            </div>

                            <form onSubmit={(e) => { e.preventDefault(); handleAddImage(); }}>
                              <div className="form-group">
                                <label className="form-label">Ou saisir une URL d'image personnalisée</label>
                                <input 
                                  type="url" 
                                  placeholder="https://ex.com/bijou.jpg" 
                                  value={newImageUrl} 
                                  onChange={(e) => setNewImageUrl(e.target.value)}
                                  className="form-input" 
                                  required
                                />
                              </div>
                              <div className="form-group">
                                <label className="form-label">Légende / Note d'angle</label>
                                <input 
                                  type="text" 
                                  placeholder="Ex: Détail du fermoir" 
                                  value={newImageCaption} 
                                  onChange={(e) => setNewImageCaption(e.target.value)}
                                  className="form-input" 
                                />
                              </div>
                              <div className="form-actions">
                                <button type="button" className="btn btn-secondary" onClick={() => setShowAddImageForm(false)}>Annuler</button>
                                <button type="submit" className="btn btn-primary">Ajouter</button>
                              </div>
                            </form>
                          </div>
                        </div>
                      )}

                      {/* Edit controls for image */}
                      {isEditMode && activeOrder.images && activeOrder.images.length > 0 && (
                        <div className="gallery-image-actions">
                          <button 
                            className="btn-icon btn-icon-danger"
                            onClick={() => handleDeleteImage(activeImageIndex)}
                            title="Supprimer cette image"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      )}

                      {/* Slides rendering */}
                      {(!activeOrder.images || activeOrder.images.length === 0) ? (
                        <div className="gallery-empty">
                          <ImageIcon size={48} />
                          <div>
                            <h3>Aucune photo associée</h3>
                            {isEditMode ? (
                              <button className="btn btn-secondary" style={{ marginTop: '10px' }} onClick={() => setShowAddImageForm(true)}>
                                <Plus size={14} /> Ajouter une photo
                              </button>
                            ) : (
                              <p style={{ margin: 0 }}>Aucune illustration n'est disponible pour ce modèle actuellement.</p>
                            )}
                          </div>
                        </div>
                      ) : (
                        activeOrder.images.map((img, index) => (
                          <div key={index} className={`gallery-slide ${index === activeImageIndex ? 'active' : ''}`}>
                            <img src={img.url} alt={img.caption} className="gallery-image" />
                            <div className="gallery-caption-overlay">
                              {isEditMode ? (
                                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                                  <input 
                                    type="text" 
                                    value={img.caption} 
                                    onChange={(e) => handleUpdateImageCaption(index, e.target.value)}
                                    className="inline-input"
                                    style={{ color: '#fff', borderBottom: '1px dashed #fff', padding: '2px' }}
                                  />
                                </div>
                              ) : (
                                <span className="gallery-caption-text">{img.caption}</span>
                              )}
                            </div>
                          </div>
                        ))
                      )}

                      {/* Navigation arrows */}
                      {activeOrder.images && activeOrder.images.length > 1 && (
                        <>
                          <button 
                            className="gallery-arrow left" 
                            onClick={() => setActiveImageIndex(prev => (prev === 0 ? activeOrder.images.length - 1 : prev - 1))}
                          >
                            <ChevronLeft size={20} />
                          </button>
                          <button 
                            className="gallery-arrow right" 
                            onClick={() => setActiveImageIndex(prev => (prev === activeOrder.images.length - 1 ? 0 : prev + 1))}
                          >
                            <ChevronRight size={20} />
                          </button>
                        </>
                      )}

                      {/* Carousel Indicator Dots */}
                      {activeOrder.images && activeOrder.images.length > 1 && (
                        <div className="gallery-dots">
                          {activeOrder.images.map((_, index) => (
                            <span 
                              key={index} 
                              className={`gallery-dot ${index === activeImageIndex ? 'active' : ''}`}
                              onClick={() => setActiveImageIndex(index)}
                            />
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Image gallery quick management buttons (Edit Mode) */}
                    {isEditMode && activeOrder.images && activeOrder.images.length > 0 && (
                      <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'flex-end' }}>
                        <button className="btn btn-secondary" onClick={() => setShowAddImageForm(true)}>
                          <Plus size={14} /> Ajouter une autre photo
                        </button>
                      </div>
                    )}
                  </div>

                  {/* RIGHT COLUMN: Specifications & Description */}
                  <div className="specs-panel">
                    <div className="glass-panel" style={{ padding: '1.5rem', background: 'rgba(11, 15, 25, 0.4)' }}>
                      <h3 style={{ marginBottom: '1.2rem', borderBottom: '1px solid var(--border-glass)', paddingBottom: '0.6rem', color: '#fbbf24' }}>
                        Fiche Technique Bijou
                      </h3>

                      <div className="spec-item" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '4px' }}>
                        <span className="spec-label">
                          <Scissors size={14} style={{ marginRight: '4px', verticalAlign: 'middle', display: 'inline' }} /> Métaux & Gemmes
                        </span>
                        <span className="spec-val" style={{ width: '100%', textAlign: 'left', fontWeight: 'bold' }}>
                          {isEditMode ? (
                            <input 
                              type="text" 
                              value={activeOrder.budget} 
                              onChange={(e) => handleUpdateOrder(activeOrder.id, 'budget', e.target.value)}
                              className="inline-input"
                            />
                          ) : (
                            activeOrder.budget
                          )}
                        </span>
                      </div>

                      <div className="spec-item">
                        <span className="spec-label">
                          <Calendar size={14} style={{ marginRight: '4px', verticalAlign: 'middle', display: 'inline' }} /> Date d'archivage
                        </span>
                        <span className="spec-val">
                          {isEditMode ? (
                            <input 
                              type="date" 
                              value={activeOrder.date} 
                              onChange={(e) => handleUpdateOrder(activeOrder.id, 'date', e.target.value)}
                              className="inline-input"
                              style={{ width: '130px', textAlign: 'right' }}
                            />
                          ) : (
                            activeOrder.date
                          )}
                        </span>
                      </div>

                      <div className="spec-item">
                        <span className="spec-label">
                          <User size={14} style={{ marginRight: '4px', verticalAlign: 'middle', display: 'inline' }} /> Temps de fabrication
                        </span>
                        <span className="spec-val">
                          {isEditMode ? (
                            <input 
                              type="text" 
                              value={activeOrder.manager} 
                              onChange={(e) => handleUpdateOrder(activeOrder.id, 'manager', e.target.value)}
                              className="inline-input"
                              style={{ width: '150px', textAlign: 'right' }}
                            />
                          ) : (
                            activeOrder.manager
                          )}
                        </span>
                      </div>

                      <div className="spec-item" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '4px' }}>
                        <span className="spec-label">
                          <MapPin size={14} style={{ marginRight: '4px', verticalAlign: 'middle', display: 'inline' }} /> Taille & Dimensions
                        </span>
                        <span className="spec-val" style={{ width: '100%', textAlign: 'left' }}>
                          {isEditMode ? (
                            <input 
                              type="text" 
                              value={activeOrder.address} 
                              onChange={(e) => handleUpdateOrder(activeOrder.id, 'address', e.target.value)}
                              className="inline-input"
                            />
                          ) : (
                            activeOrder.address
                          )}
                        </span>
                      </div>
                    </div>

                    {/* Description / Fabrication steps section */}
                    <div className="glass-panel" style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                      <h3 style={{ marginBottom: '1rem', color: '#fbbf24' }}>Instructions de Montage & Notes Techniques</h3>
                      {isEditMode ? (
                        <textarea 
                          rows="8" 
                          value={activeOrder.description} 
                          onChange={(e) => handleUpdateOrder(activeOrder.id, 'description', e.target.value)}
                          className="form-textarea"
                          style={{ flex: 1 }}
                        />
                      ) : (
                        <p style={{ margin: 0, whiteSpace: 'pre-line', flex: 1, fontSize: '0.95rem' }}>
                          {activeOrder.description}
                        </p>
                      )}
                    </div>
                  </div>

                </div>
              </div>
            )}
          </div>
        )}

        {/* ==========================================================================
           PAGES 3+: GENERIC CUSTOM PAGES
           ========================================================================== */}
        {currentPage !== 'home' && currentPage !== 'clients' && customPages[currentPage] && (
          <div className="glass-panel">
            <h1 className="editable-container">
              {isEditMode ? (
                <input 
                  type="text" 
                  value={customPages[currentPage].title} 
                  onChange={(e) => handleUpdateCustomPage(currentPage, 'title', e.target.value)}
                  className="inline-input"
                  style={{ fontSize: '2.5rem', fontWeight: 800 }}
                />
              ) : (
                customPages[currentPage].title
              )}
            </h1>
            
            <div style={{ marginTop: '2rem' }}>
              {isEditMode ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <label className="form-label" style={{ color: 'var(--color-amber)' }}><FileText size={14} style={{ display: 'inline', marginRight: '4px' }} /> Contenu de la page (HTML supporté)</label>
                  <textarea 
                    rows="15" 
                    value={customPages[currentPage].content} 
                    onChange={(e) => handleUpdateCustomPage(currentPage, 'content', e.target.value)}
                    className="form-textarea"
                    style={{ fontFamily: 'monospace', fontSize: '0.9rem' }}
                  />
                </div>
              ) : (
                <div 
                  className="custom-page-rendered"
                  dangerouslySetInnerHTML={{ __html: customPages[currentPage].content }}
                />
              )}
            </div>
          </div>
        )}

      </main>

      {/* Floating Action Button (FAB) for Edit Mode Toggle */}
      <button 
        className={`fab-toggle-edit ${isEditMode ? 'active' : ''}`}
        onClick={() => setIsEditMode(!isEditMode)}
        title={isEditMode ? "Quitter le mode édition" : "Passer au mode édition"}
        style={{ color: '#fbbf24', borderColor: 'rgba(217,119,6,0.3)' }}
      >
        {isEditMode ? <Eye size={24} /> : <Edit size={24} />}
      </button>
    </div>
  );
}

export default App;
