import React, { useState, useEffect } from 'react';
import { 
  Edit, Eye, Plus, Trash2, ArrowLeft, 
  Building2, Briefcase, Calendar, 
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
  
  // Lightbox modal state
  const [lightboxImage, setLightboxImage] = useState(null);

  // Form states (Admin)
  const [showAddClientForm, setShowAddClientForm] = useState(false);
  const [newClientName, setNewClientName] = useState('');
  const [newClientSector, setNewClientSector] = useState('');

  const [showAddOrderForm, setShowAddOrderForm] = useState(false);
  const [newOrderTitle, setNewOrderTitle] = useState('');
  const [newOrderDate, setNewOrderDate] = useState(new Date().toISOString().split('T')[0]);
  const [newOrderDescription, setNewOrderDescription] = useState('');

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

  // Helpers to retrieve currently selected client & order (model)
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
      sector: newClientSector || 'Gamme standard',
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
    setNewOrderDate(new Date().toISOString().split('T')[0]);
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
  // IMAGES OPERATIONS (EDIT & LOCAL UPLOAD)
  // ----------------------------------------------------
  const handleAddImage = (urlInput, captionInput) => {
    const targetUrl = urlInput || newImageUrl;
    const targetCaption = captionInput || newImageCaption;
    
    if (!targetUrl.trim()) return;

    const newImage = {
      url: targetUrl,
      caption: targetCaption || 'Photo de référence'
    };

    setClients(prev => prev.map(c => {
      if (c.id === selectedClientId) {
        return {
          ...c,
          orders: c.orders.map(o => {
            if (o.id === selectedOrderId) {
              return { ...o, images: [...(o.images || []), newImage] };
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
  };

  const handleLocalImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      // FileReader result holds the Base64 Data URL
      handleAddImage(reader.result, file.name.split('.')[0]);
    };
    reader.readAsDataURL(file);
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
          <AlertTriangle size={16} /> Mode Édition Actif — Provence Fonderie
        </div>
      )}

      {/* Navigation Header */}
      <header className="header">
        <div className="nav-container">
          <div className="logo" onClick={() => { setCurrentPage('home'); setSelectedClientId(null); setSelectedOrderId(null); }} style={{ cursor: 'pointer' }}>
            <Building2 size={24} style={{ stroke: 'url(#logo-grad)' }} />
            Provence Fonderie
            {/* SVG Gradient definition for logo */}
            <svg width="0" height="0" style={{ position: 'absolute' }}>
              <linearGradient id="logo-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fbbf24" />
                <stop offset="100%" stopColor="#d97706" />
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
           PAGE 1: HOME PAGE
           ========================================================================== */}
        {currentPage === 'home' && (
          <div className="glass-panel" style={{ animationDelay: '0.1s' }}>
            <div className="hero-section">
              <h1>
                {isEditMode ? (
                  <input 
                    type="text" 
                    value={customPages.home_title_raw?.title || "Provence Fonderie — Registre & Archive"} 
                    onChange={(e) => handleUpdateCustomPage('home_title_raw', 'title', e.target.value)}
                    className="inline-input"
                    style={{ textAlign: 'center', fontSize: '2.5rem', fontWeight: 800 }}
                  />
                ) : (
                  customPages.home_title_raw?.title || "Provence Fonderie — Registre & Archive"
                )}
              </h1>
              <p className="hero-subtitle">
                {isEditMode ? (
                  <textarea 
                    value={customPages.home_subtitle_raw?.content || "Archive technique et visuelle de notre atelier de fonderie et de bijouterie. Retrouvez les modèles coulés pour les reproduire fidèlement."} 
                    onChange={(e) => handleUpdateCustomPage('home_subtitle_raw', 'content', e.target.value)}
                    className="form-textarea"
                    style={{ textAlign: 'center', background: 'transparent', border: '1px dashed var(--color-amber)', color: 'var(--text-secondary)' }}
                  />
                ) : (
                  customPages.home_subtitle_raw?.content || "Archive technique et visuelle de notre atelier de fonderie et de bijouterie. Retrouvez les modèles coulés pour les reproduire fidèlement."
                )}
              </p>
              
              <button className="btn btn-primary" onClick={() => { setCurrentPage('clients'); setSelectedClientId(null); }}>
                Consulter l'Archive des Modèles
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
           PAGE 2: CLIENTS & MODELS REGISTER
           ========================================================================== */}
        {currentPage === 'clients' && (
          <div>
            {/* View Client Listing */}
            {selectedClientId === null && (
              <div className="glass-panel">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                  <div>
                    <h2>Registre des Commanditaires</h2>
                    <p>Sélectionnez un client ou une boutique pour afficher son historique de créations.</p>
                  </div>
                  {isEditMode && (
                    <button className="btn btn-primary" onClick={() => setShowAddClientForm(!showAddClientForm)}>
                      <Plus size={16} /> Ajouter un Client / Boutique
                    </button>
                  )}
                </div>

                {/* Form to add client */}
                {isEditMode && showAddClientForm && (
                  <form onSubmit={handleAddClient} className="admin-card">
                    <div className="admin-title"><Building2 size={18} /> Nouveau Client</div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                      <div className="form-group">
                        <label className="form-label">Nom de la boutique ou du commanditaire</label>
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
                        <label className="form-label">Gamme / Catégorie</label>
                        <input 
                          type="text" 
                          placeholder="Ex: Haute Couture" 
                          value={newClientSector} 
                          onChange={(e) => setNewClientSector(e.target.value)}
                          className="form-input" 
                        />
                      </div>
                    </div>
                    <div className="form-actions">
                      <button type="button" className="btn btn-secondary" onClick={() => setShowAddClientForm(false)}>Annuler</button>
                      <button type="submit" className="btn btn-primary">Créer</button>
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
                            title="Supprimer"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      )}

                      <div className="client-header">
                        <div className="client-avatar" style={{ background: 'linear-gradient(135deg, #d97706, #fbbf24)', color: '#fff' }}>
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
                    <div className="admin-title"><Briefcase size={18} /> Enregistrer un Nouveau Modèle pour {activeClient?.name}</div>
                    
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
                        <label className="form-label">Date d'Archivage / Création</label>
                        <input 
                          type="date" 
                          value={newOrderDate} 
                          onChange={(e) => setNewOrderDate(e.target.value)}
                          className="form-input" 
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label className="form-label">Instructions de fabrication & Notes techniques</label>
                      <textarea 
                        rows="5" 
                        placeholder="Spécifiez la technique de coulée, les métaux, le traitement thermique, ou le sertissage..." 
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
                            </div>
                          ) : (
                            <h3>{order.title}</h3>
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
                                title="Supprimer"
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                          ) : (
                            <>
                              <span className="order-date">Créé le {order.date}</span>
                              <span style={{ color: 'var(--text-muted)' }}>Consulter →</span>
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

                <div className="orders-header-card" style={{ marginBottom: '2rem' }}>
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
                    <p style={{ margin: 0 }}>Réf. Modèle : <strong>#{activeOrder.id}</strong></p>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Date d'archivage :</span>
                    {isEditMode ? (
                      <input 
                        type="date" 
                        value={activeOrder.date} 
                        onChange={(e) => handleUpdateOrder(activeOrder.id, 'date', e.target.value)}
                        className="inline-input"
                        style={{ width: '130px' }}
                      />
                    ) : (
                      <strong>{activeOrder.date}</strong>
                    )}
                  </div>
                </div>

                <div className="order-detail-grid" style={{ gridTemplateColumns: '1fr' }}>
                  
                  {/* Gallery & Upload Panel */}
                  <div className="glass-panel" style={{ padding: '1.5rem', background: 'rgba(11, 15, 25, 0.25)', marginBottom: '1.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                      <h3 style={{ color: '#fbbf24', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <ImageIcon size={18} /> Photos de Référence
                      </h3>
                      {isEditMode && (
                        <div style={{ display: 'flex', gap: '10px' }}>
                          {/* Local file uploader */}
                          <label className="btn btn-secondary" style={{ cursor: 'pointer', fontSize: '0.85rem', padding: '6px 12px' }}>
                            <Plus size={14} style={{ marginRight: '4px', display: 'inline' }} /> Charger photo locale
                            <input 
                              type="file" 
                              accept="image/*" 
                              onChange={handleLocalImageUpload} 
                              style={{ display: 'none' }} 
                            />
                          </label>
                          <button className="btn btn-secondary" style={{ fontSize: '0.85rem', padding: '6px 12px' }} onClick={() => setShowAddImageForm(!showAddImageForm)}>
                            <Plus size={14} /> URL Image
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Image URL Form overlay */}
                    {isEditMode && showAddImageForm && (
                      <div className="admin-card" style={{ marginBottom: '1.5rem' }}>
                        <div className="admin-title" style={{ justifyContent: 'space-between' }}>
                          <span>Ajouter une image par URL</span>
                          <button type="button" onClick={() => setShowAddImageForm(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#fff' }}>
                            <X size={16} />
                          </button>
                        </div>
                        
                        {/* Stock selector */}
                        <div style={{ marginBottom: '1rem' }}>
                          <label className="form-label" style={{ marginBottom: '8px' }}>Images pré-chargées :</label>
                          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', gap: '6px' }}>
                            {STOCK_IMAGES.map((img, idx) => (
                              <button
                                key={idx}
                                type="button"
                                onClick={() => {
                                  setNewImageUrl(img.url);
                                  setNewImageCaption(img.label);
                                }}
                                style={{
                                  padding: '2px',
                                  background: 'rgba(255,255,255,0.05)',
                                  border: newImageUrl === img.url ? '2px solid var(--color-amber)' : '1px solid var(--border-glass)',
                                  borderRadius: '4px',
                                  cursor: 'pointer',
                                  height: '40px'
                                }}
                              >
                                <img src={img.url} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '2px' }} />
                              </button>
                            ))}
                          </div>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                          <div className="form-group">
                            <label className="form-label">Lien / URL de l'image</label>
                            <input 
                              type="url" 
                              placeholder="https://images.com/pic.jpg" 
                              value={newImageUrl} 
                              onChange={(e) => setNewImageUrl(e.target.value)}
                              className="form-input"
                            />
                          </div>
                          <div className="form-group">
                            <label className="form-label">Description rapide (caption)</label>
                            <input 
                              type="text" 
                              placeholder="Ex: Face avant" 
                              value={newImageCaption} 
                              onChange={(e) => setNewImageCaption(e.target.value)}
                              className="form-input"
                            />
                          </div>
                        </div>
                        <div className="form-actions">
                          <button type="button" className="btn btn-secondary" onClick={() => setShowAddImageForm(false)}>Annuler</button>
                          <button type="button" className="btn btn-primary" onClick={() => handleAddImage()}>Ajouter</button>
                        </div>
                      </div>
                    )}

                    {/* Thumbnails grid representation */}
                    {(!activeOrder.images || activeOrder.images.length === 0) ? (
                      <div style={{ textAlign: 'center', padding: '2.5rem 0', color: 'var(--text-muted)', border: '1px dashed var(--border-glass)', borderRadius: 'var(--radius-sm)' }}>
                        <ImageIcon size={32} style={{ marginBottom: '8px', opacity: 0.5 }} />
                        <p style={{ fontSize: '0.9rem', margin: 0 }}>Aucune photo enregistrée pour ce modèle.</p>
                      </div>
                    ) : (
                      <div className="thumbnails-grid">
                        {activeOrder.images.map((img, index) => (
                          <div key={index} className="thumbnail-wrapper" onClick={() => setLightboxImage(img)}>
                            <img src={img.url} alt={img.caption} className="thumbnail-img" />
                            
                            {isEditMode ? (
                              <button 
                                className="thumbnail-delete-btn" 
                                onClick={(e) => { e.stopPropagation(); handleDeleteImage(index); }}
                                title="Supprimer la photo"
                              >
                                <X size={12} />
                              </button>
                            ) : null}

                            {/* Caption overlay on hover */}
                            <div style={{
                              position: 'absolute',
                              bottom: 0,
                              left: 0,
                              right: 0,
                              background: 'rgba(0,0,0,0.7)',
                              color: '#fff',
                              fontSize: '0.75rem',
                              padding: '4px',
                              textAlign: 'center',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              whiteSpace: 'nowrap'
                            }}>
                              {isEditMode ? (
                                <input 
                                  type="text" 
                                  value={img.caption} 
                                  onChange={(e) => handleUpdateImageCaption(index, e.target.value)}
                                  onClick={e => e.stopPropagation()}
                                  className="inline-input"
                                  style={{ color: '#fff', borderBottom: '1px dashed #fff', fontSize: '0.7rem', padding: 0 }}
                                />
                              ) : (
                                img.caption
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Fabrication Instructions & Technical notes */}
                  <div className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column' }}>
                    <h3 style={{ marginBottom: '1.2rem', color: '#fbbf24', borderBottom: '1px solid var(--border-glass)', paddingBottom: '0.6rem' }}>
                      Instructions de Montage & Notes Techniques
                    </h3>
                    {isEditMode ? (
                      <textarea 
                        rows="12" 
                        value={activeOrder.description} 
                        onChange={(e) => handleUpdateOrder(activeOrder.id, 'description', e.target.value)}
                        className="form-textarea"
                        style={{ flex: 1, fontFamily: 'inherit', fontSize: '0.95rem' }}
                      />
                    ) : (
                      <p style={{ margin: 0, whiteSpace: 'pre-line', flex: 1, fontSize: '1rem', color: 'var(--text-secondary)' }}>
                        {activeOrder.description}
                      </p>
                    )}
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

      {/* LIGHTBOX MODAL OVERLAY */}
      {lightboxImage && (
        <div className="lightbox-overlay" onClick={() => setLightboxImage(null)}>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button className="lightbox-close" onClick={() => setLightboxImage(null)}>
              <X size={20} /> Fermer
            </button>
            <img src={lightboxImage.url} alt={lightboxImage.caption} className="lightbox-img" />
            {lightboxImage.caption && (
              <div className="lightbox-caption">{lightboxImage.caption}</div>
            )}
          </div>
        </div>
      )}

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
