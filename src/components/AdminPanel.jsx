import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  PackagePlus, 
  Image as ImageIcon, 
  Calendar, 
  Trash2, 
  Edit3, 
  Upload, 
  Check, 
  X, 
  Plus, 
  RotateCcw, 
  DollarSign, 
  ShoppingBag, 
  Users, 
  AlertCircle,
  CheckCircle2,
  Tag,
  Search,
  Sparkles,
  LogOut,
  UserCheck,
  Palette,
  Eye,
  Copy
} from 'lucide-react';
import { useInventory } from '../context/InventoryContext';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { CATEGORIES, SIZES } from '../data/seasons';
import AdminLogin from './AdminLogin';

export default function AdminPanel() {
  const { isAuthenticated, adminUser, logout } = useAuth();
  const { seasons, updateSeasonInfo, resetSeasonsToDefault } = useTheme();
  const { 
    costumes, 
    bookings, 
    imageLibrary, 
    addCostume, 
    updateCostume, 
    deleteCostume, 
    uploadImageToLibrary, 
    deleteImageFromLibrary,
    updateBookingStatus, 
    resetToDefaults 
  } = useInventory();

  const [adminTab, setAdminTab] = useState('inventory'); // 'inventory', 'seasons', 'media', 'bookings'
  
  // Costume Form State (For Add or Edit)
  const [editingId, setEditingId] = useState(null);
  const [formTitle, setFormTitle] = useState('');
  const [formCategory, setFormCategory] = useState(CATEGORIES[1]);
  const [formRentalPrice, setFormRentalPrice] = useState(35);
  const [formPurchasePrice, setFormPurchasePrice] = useState(130);
  const [formStock, setFormStock] = useState(5);
  const [formFeaturedMonth, setFormFeaturedMonth] = useState(1);
  const [formSizes, setFormSizes] = useState(['S', 'M', 'L']);
  const [formImage, setFormImage] = useState('');
  const [formDescription, setFormDescription] = useState('');
  const [formInclusions, setFormInclusions] = useState('');

  // Season Editor Form State
  const [editSeasonId, setEditSeasonId] = useState(1);
  const targetSeason = seasons.find(s => s.id === parseInt(editSeasonId, 10)) || seasons[0];
  const [seasonTitle, setSeasonTitle] = useState(targetSeason.title);
  const [seasonSubtitle, setSeasonSubtitle] = useState(targetSeason.subtitle);
  const [seasonQuote, setSeasonQuote] = useState(targetSeason.quote);
  const [seasonBadge, setSeasonBadge] = useState(targetSeason.badge);
  const [seasonHeroImage, setSeasonHeroImage] = useState(targetSeason.heroImage);
  const [seasonPrimary, setSeasonPrimary] = useState(targetSeason.primary);
  const [seasonSuccessMsg, setSeasonSuccessMsg] = useState('');

  // Media upload form state
  const [uploadTitle, setUploadTitle] = useState('');
  const [uploadUrl, setUploadUrl] = useState('');
  const [uploadSuccessMsg, setUploadSuccessMsg] = useState('');

  // Protect Admin Panel if not logged in
  if (!isAuthenticated) {
    return <AdminLogin />;
  }

  // Sync Season Form when editSeasonId changes
  const handleSelectSeasonToEdit = (id) => {
    const monthId = parseInt(id, 10);
    setEditSeasonId(monthId);
    const s = seasons.find(item => item.id === monthId);
    if (s) {
      setSeasonTitle(s.title);
      setSeasonSubtitle(s.subtitle);
      setSeasonQuote(s.quote);
      setSeasonBadge(s.badge);
      setSeasonHeroImage(s.heroImage);
      setSeasonPrimary(s.primary);
    }
  };

  const handleSaveSeasonChanges = (e) => {
    e.preventDefault();
    updateSeasonInfo(parseInt(editSeasonId, 10), {
      title: seasonTitle,
      subtitle: seasonSubtitle,
      quote: seasonQuote,
      badge: seasonBadge,
      heroImage: seasonHeroImage,
      primary: seasonPrimary
    });
    setSeasonSuccessMsg(`¡Información de la temporada de ${targetSeason.name} guardada correctamente!`);
    setTimeout(() => setSeasonSuccessMsg(''), 4000);
  };

  // Dashboard calculation stats
  const totalCostumesCount = costumes.length;
  const activeBookingsCount = bookings.filter(b => b.status === 'Activo' || b.status === 'Reservado').length;
  const totalRevenue = bookings.reduce((sum, b) => sum + b.totalPrice, 0);

  const handleEditClick = (c) => {
    setEditingId(c.id);
    setFormTitle(c.title);
    setFormCategory(c.category);
    setFormRentalPrice(c.rentalPrice);
    setFormPurchasePrice(c.purchasePrice);
    setFormStock(c.stock);
    setFormFeaturedMonth(c.featuredMonth || 1);
    setFormSizes(c.sizes || ['M']);
    setFormImage(c.image);
    setFormDescription(c.description);
    setFormInclusions(Array.isArray(c.inclusions) ? c.inclusions.join(', ') : c.inclusions);
    window.scrollTo({ top: 300, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setFormTitle('');
    setFormDescription('');
    setFormImage('');
    setFormInclusions('');
  };

  const handleSaveCostumeForm = (e) => {
    e.preventDefault();
    if (!formTitle.trim() || !formImage.trim()) {
      alert('Por favor introduce un título e imagen válidos.');
      return;
    }

    const payload = {
      title: formTitle,
      category: formCategory,
      rentalPrice: parseFloat(formRentalPrice),
      purchasePrice: parseFloat(formPurchasePrice),
      stock: parseInt(formStock, 10),
      featuredMonth: parseInt(formFeaturedMonth, 10),
      sizes: formSizes,
      image: formImage,
      description: formDescription,
      inclusions: formInclusions
    };

    if (editingId) {
      updateCostume(editingId, payload);
      alert('Disfraz actualizado con éxito.');
    } else {
      addCostume(payload);
      alert('¡Nuevo disfraz guardado e incorporado al inventario!');
    }

    handleCancelEdit();
  };

  // Image Upload File Handler (converts local image to base64)
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadUrl(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveUploadedMedia = (e) => {
    e.preventDefault();
    if (!uploadUrl) {
      alert('Por favor selecciona una imagen o introduce un enlace.');
      return;
    }
    const title = uploadTitle || `Foto ${Date.now()}`;
    uploadImageToLibrary(title, uploadUrl, ['Admin', 'Subido']);
    setUploadTitle('');
    setUploadUrl('');
    setUploadSuccessMsg('¡Foto subida correctamente a la galería del sistema!');
    setTimeout(() => setUploadSuccessMsg(''), 4000);
  };

  const toggleSizeCheckbox = (size) => {
    setFormSizes(prev => 
      prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]
    );
  };

  return (
    <div className="space-y-8">
      
      {/* Top Banner & Stats Header */}
      <div className="glass-panel p-6 rounded-3xl border border-white/10 space-y-4 bg-slate-900 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded bg-amber-500/20 text-amber-300 text-xs font-bold border border-amber-500/30 flex items-center gap-1">
                <UserCheck className="w-3.5 h-3.5" />
                Administradora: {adminUser}
              </span>
              <span className="text-xs text-slate-400">Bodegón de los Trajes v2.6</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white font-heading mt-1">
              Panel de Administración Personalizable
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                if (confirm('¿Estás seguro de restablecer todas las imágenes, temporadas e inventario predeterminados?')) {
                  resetToDefaults();
                  resetSeasonsToDefault();
                  alert('Datos e imágenes restablecidos.');
                }
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-slate-300 text-xs font-bold transition shadow"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Restablecer Valores Iniciales
            </button>

            <button
              onClick={logout}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-rose-500/20 hover:bg-rose-500 text-rose-300 hover:text-white text-xs font-bold border border-rose-500/30 transition shadow"
            >
              <LogOut className="w-3.5 h-3.5" />
              Cerrar Sesión
            </button>
          </div>
        </div>

        {/* Dashboard Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 pt-2">
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-500/30">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] text-slate-400 uppercase font-semibold">Total Trajes</p>
              <p className="text-xl font-black text-white">{totalCostumesCount}</p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/30">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] text-slate-400 uppercase font-semibold">Alquileres Activos</p>
              <p className="text-xl font-black text-white">{activeBookingsCount}</p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-rose-500/20 text-rose-400 flex items-center justify-center border border-rose-500/30">
              <DollarSign className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] text-slate-400 uppercase font-semibold">Ingresos Reservas</p>
              <p className="text-xl font-black text-white">{totalRevenue.toFixed(2)}€</p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center border border-purple-500/30">
              <ImageIcon className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] text-slate-400 uppercase font-semibold">Fotos en Galería</p>
              <p className="text-xl font-black text-white">{imageLibrary.length}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Admin Navigation Tabs */}
      <div className="flex border-b border-white/10 gap-2 overflow-x-auto pb-1">
        <button
          onClick={() => setAdminTab('inventory')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2 border ${
            adminTab === 'inventory'
              ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-lg'
              : 'bg-white/5 hover:bg-white/10 text-slate-300 border-white/10'
          }`}
        >
          <PackagePlus className="w-4 h-4" />
          Editar Trajes e Inventario
        </button>

        <button
          onClick={() => setAdminTab('seasons')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2 border ${
            adminTab === 'seasons'
              ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-lg'
              : 'bg-white/5 hover:bg-white/10 text-slate-300 border-white/10'
          }`}
        >
          <Palette className="w-4 h-4" />
          Editar Temporadas (12 Meses & Portadas)
        </button>

        <button
          onClick={() => setAdminTab('media')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2 border ${
            adminTab === 'media'
              ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-lg'
              : 'bg-white/5 hover:bg-white/10 text-slate-300 border-white/10'
          }`}
        >
          <ImageIcon className="w-4 h-4" />
          Subir Fotos & Galería
        </button>

        <button
          onClick={() => setAdminTab('bookings')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2 border ${
            adminTab === 'bookings'
              ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-lg'
              : 'bg-white/5 hover:bg-white/10 text-slate-300 border-white/10'
          }`}
        >
          <Calendar className="w-4 h-4" />
          Control de Alquileres ({bookings.length})
        </button>
      </div>

      {/* TAB 1: INVENTORY CRUD FORM & LIST */}
      {adminTab === 'inventory' && (
        <div className="space-y-8">
          
          {/* Add / Edit Form Card */}
          <div className="glass-panel p-6 rounded-3xl border border-white/15 bg-slate-900/90 space-y-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2 font-heading">
                {editingId ? <Edit3 className="w-5 h-5 text-amber-400" /> : <Plus className="w-5 h-5 text-emerald-400" />}
                {editingId ? `Editar Disfraz (${editingId})` : 'Añadir Nuevo Disfraz al Catálogo'}
              </h3>
              {editingId && (
                <button
                  onClick={handleCancelEdit}
                  className="px-3 py-1 rounded bg-white/10 text-xs text-slate-300 hover:text-white"
                >
                  Cancelar Edición
                </button>
              )}
            </div>

            <form onSubmit={handleSaveCostumeForm} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                
                {/* Title */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Nombre / Título del Disfraz:</label>
                  <input
                    type="text"
                    required
                    placeholder="Ej: Conjunto Corsaria Real..."
                    value={formTitle}
                    onChange={(e) => setFormTitle(e.target.value)}
                    className="w-full bg-slate-950 border border-white/15 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                  />
                </div>

                {/* Category */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Categoría:</label>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value)}
                    className="w-full bg-slate-950 border border-white/15 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                  >
                    {CATEGORIES.filter(c => c !== "Todos").map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                {/* Featured Month */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Mes Destacado (Temática):</label>
                  <select
                    value={formFeaturedMonth}
                    onChange={(e) => setFormFeaturedMonth(e.target.value)}
                    className="w-full bg-slate-950 border border-white/15 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                  >
                    {seasons.map(s => (
                      <option key={s.id} value={s.id}>#{s.id} - {s.name} ({s.badge})</option>
                    ))}
                  </select>
                </div>

                {/* Rental Price */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Precio Alquiler (€ / día):</label>
                  <input
                    type="number"
                    step="0.5"
                    required
                    value={formRentalPrice}
                    onChange={(e) => setFormRentalPrice(e.target.value)}
                    className="w-full bg-slate-950 border border-white/15 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                  />
                </div>

                {/* Purchase Price */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Precio Venta Directa (€):</label>
                  <input
                    type="number"
                    step="1"
                    required
                    value={formPurchasePrice}
                    onChange={(e) => setFormPurchasePrice(e.target.value)}
                    className="w-full bg-slate-950 border border-white/15 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                  />
                </div>

                {/* Available Stock */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Unidades en Stock:</label>
                  <input
                    type="number"
                    min="0"
                    required
                    value={formStock}
                    onChange={(e) => setFormStock(e.target.value)}
                    className="w-full bg-slate-950 border border-white/15 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                  />
                </div>

              </div>

              {/* Sizes Checkbox group */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Tallas Disponibles:</label>
                <div className="flex flex-wrap gap-3 p-2 bg-slate-950 rounded-xl border border-white/10">
                  {SIZES.map(s => (
                    <label key={s} className="flex items-center gap-1.5 text-xs text-slate-300 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formSizes.includes(s)}
                        onChange={() => toggleSizeCheckbox(s)}
                        className="accent-amber-500 rounded"
                      />
                      <span>{s}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Image URL & Gallery Picker */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">URL de la Imagen Principal:</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    required
                    placeholder="https://images.unsplash.com/... o /hero_bodegon.jpg"
                    value={formImage}
                    onChange={(e) => setFormImage(e.target.value)}
                    className="flex-1 bg-slate-950 border border-white/15 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                  />
                  
                  <select
                    onChange={(e) => {
                      if (e.target.value) setFormImage(e.target.value);
                    }}
                    className="bg-slate-800 border border-white/15 rounded-xl text-xs text-slate-300 px-3"
                  >
                    <option value="">Seleccionar de Galería...</option>
                    {imageLibrary.map(img => (
                      <option key={img.id} value={img.url}>{img.title}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Description & Inclusions */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Descripción corta:</label>
                  <textarea
                    rows={3}
                    placeholder="Traje con detalles finos de encaje..."
                    value={formDescription}
                    onChange={(e) => setFormDescription(e.target.value)}
                    className="w-full bg-slate-950 border border-white/15 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Elementos incluidos (separados por coma):</label>
                  <textarea
                    rows={3}
                    placeholder="Camisa, Corpiño, Sombrero Tricorne, Cinturón..."
                    value={formInclusions}
                    onChange={(e) => setFormInclusions(e.target.value)}
                    className="w-full bg-slate-950 border border-white/15 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              {/* Form submit button */}
              <div className="pt-2 flex justify-end gap-3">
                {editingId && (
                  <button
                    type="button"
                    onClick={handleCancelEdit}
                    className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-slate-300 text-xs font-bold"
                  >
                    Cancelar
                  </button>
                )}
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs shadow-lg flex items-center gap-2"
                >
                  <Check className="w-4 h-4" />
                  {editingId ? 'Guardar Cambios' : 'Crear Disfraz'}
                </button>
              </div>

            </form>
          </div>

          {/* Existing Inventory Table */}
          <div className="glass-panel rounded-3xl border border-white/10 overflow-hidden shadow-xl">
            <div className="p-4 bg-slate-950 border-b border-white/10 flex justify-between items-center">
              <h3 className="text-sm font-bold text-white font-heading">Listado Actual de Trajes ({costumes.length})</h3>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-white/5 uppercase text-[10px] font-bold text-slate-400">
                  <tr>
                    <th className="p-3">Imagen</th>
                    <th className="p-3">Título / Nombre</th>
                    <th className="p-3">Categoría</th>
                    <th className="p-3">Alquiler / día</th>
                    <th className="p-3">Venta</th>
                    <th className="p-3">Stock</th>
                    <th className="p-3 text-right">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {costumes.map(c => (
                    <tr key={c.id} className="hover:bg-white/5 transition">
                      <td className="p-3">
                        <img src={c.image} alt="" className="w-10 h-10 rounded-lg object-cover" />
                      </td>
                      <td className="p-3 font-bold text-white">
                        {c.title}
                        <div className="text-[10px] text-slate-400 font-normal">Mes #{c.featuredMonth}</div>
                      </td>
                      <td className="p-3">
                        <span className="px-2 py-0.5 rounded bg-white/10 text-[10px] font-semibold">
                          {c.category}
                        </span>
                      </td>
                      <td className="p-3 text-rose-400 font-extrabold">{c.rentalPrice}€</td>
                      <td className="p-3 font-bold text-slate-200">{c.purchasePrice}€</td>
                      <td className="p-3 font-bold">
                        <span className={`px-2 py-0.5 rounded ${c.stock > 0 ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'}`}>
                          {c.stock} ud.
                        </span>
                      </td>
                      <td className="p-3 text-right space-x-2">
                        <button
                          onClick={() => handleEditClick(c)}
                          className="p-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500 text-amber-300 hover:text-slate-950 transition"
                          title="Editar información"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => {
                            if (confirm(`¿Eliminar el disfraz "${c.title}"?`)) {
                              deleteCostume(c.id);
                            }
                          }}
                          className="p-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500 text-rose-300 hover:text-white transition"
                          title="Eliminar"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}

      {/* TAB 2: SEASONAL & HERO COVER CUSTOMIZER */}
      {adminTab === 'seasons' && (
        <div className="glass-panel p-6 rounded-3xl border border-white/15 bg-slate-900 space-y-6 shadow-xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <h3 className="text-lg font-bold text-white flex items-center gap-2 font-heading">
                <Palette className="w-5 h-5 text-amber-400" />
                Personalizador de Temporadas & Imágenes de Portada
              </h3>
              <p className="text-xs text-slate-400">
                Modifica los títulos, portadas, frases y colores de cualquiera de los 12 meses de la web.
              </p>
            </div>
          </div>

          {seasonSuccessMsg && (
            <div className="p-3 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              {seasonSuccessMsg}
            </div>
          )}

          {/* Month Selector Pills */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-2">Seleccionar Mes a Personalizar:</label>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {seasons.map(s => (
                <button
                  key={s.id}
                  onClick={() => handleSelectSeasonToEdit(s.id)}
                  className={`p-2 rounded-xl text-xs font-bold transition flex flex-col items-center border ${
                    editSeasonId === s.id
                      ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-md scale-105'
                      : 'bg-white/5 hover:bg-white/10 text-slate-300 border-white/10'
                  }`}
                >
                  <span className="text-[10px] opacity-75 font-mono">#{s.id}</span>
                  <span>{s.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Edit Season Form */}
          <form onSubmit={handleSaveSeasonChanges} className="space-y-4 pt-4 border-t border-white/10">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Título de la Temporada:</label>
                <input
                  type="text"
                  required
                  value={seasonTitle}
                  onChange={(e) => setSeasonTitle(e.target.value)}
                  className="w-full bg-slate-950 border border-white/15 rounded-xl p-2.5 text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Insignia / Badge:</label>
                <input
                  type="text"
                  required
                  value={seasonBadge}
                  onChange={(e) => setSeasonBadge(e.target.value)}
                  className="w-full bg-slate-950 border border-white/15 rounded-xl p-2.5 text-xs text-white"
                />
              </div>

            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Subtítulo / Descripción:</label>
              <textarea
                rows={2}
                required
                value={seasonSubtitle}
                onChange={(e) => setSeasonSubtitle(e.target.value)}
                className="w-full bg-slate-950 border border-white/15 rounded-xl p-2.5 text-xs text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Frase / Cita de Temporada:</label>
              <input
                type="text"
                required
                value={seasonQuote}
                onChange={(e) => setSeasonQuote(e.target.value)}
                className="w-full bg-slate-950 border border-white/15 rounded-xl p-2.5 text-xs text-white"
              />
            </div>

            {/* Hero Cover Image Selection */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Imagen de Portada Hero (URL o Galería):</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  required
                  value={seasonHeroImage}
                  onChange={(e) => setSeasonHeroImage(e.target.value)}
                  className="flex-1 bg-slate-950 border border-white/15 rounded-xl p-2.5 text-xs text-white"
                />
                
                <select
                  onChange={(e) => {
                    if (e.target.value) setSeasonHeroImage(e.target.value);
                  }}
                  className="bg-slate-800 border border-white/15 rounded-xl text-xs text-slate-300 px-3"
                >
                  <option value="">Seleccionar Foto...</option>
                  <option value="/hero_bodegon.jpg">⭐ Foto Oficial Corsarias (/hero_bodegon.jpg)</option>
                  {imageLibrary.map(img => (
                    <option key={img.id} value={img.url}>{img.title}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Preview image */}
            {seasonHeroImage && (
              <div className="relative h-40 rounded-2xl overflow-hidden border border-white/15">
                <img src={seasonHeroImage} alt="" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-slate-950/40 p-4 flex flex-col justify-end text-white">
                  <p className="text-xs font-bold">{seasonTitle}</p>
                  <p className="text-[10px] text-slate-300">{seasonBadge}</p>
                </div>
              </div>
            )}

            <div className="pt-2 flex justify-end">
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs shadow-lg flex items-center gap-2"
              >
                <Check className="w-4 h-4" />
                Guardar Cambios de la Temporada ({targetSeason.name})
              </button>
            </div>
          </form>
        </div>
      )}

      {/* TAB 3: MEDIA & PICTURE MANAGER */}
      {adminTab === 'media' && (
        <div className="space-y-6">
          
          {/* Upload Form Card */}
          <div className="glass-panel p-6 rounded-3xl border border-white/15 bg-slate-900 space-y-4">
            <h3 className="text-lg font-bold text-white flex items-center gap-2 font-heading">
              <Upload className="w-5 h-5 text-purple-400" />
              Subir Nueva Foto / Imagen de Disfraz
            </h3>

            {uploadSuccessMsg && (
              <div className="p-3 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                {uploadSuccessMsg}
              </div>
            )}

            <form onSubmit={handleSaveUploadedMedia} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Título de la Foto:</label>
                  <input
                    type="text"
                    placeholder="Ej: Pirata de Gala 2026..."
                    value={uploadTitle}
                    onChange={(e) => setUploadTitle(e.target.value)}
                    className="w-full bg-slate-950 border border-white/15 rounded-xl p-2.5 text-xs text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Seleccionar Archivo Local de Imagen:</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="w-full bg-slate-950 text-xs text-slate-300 p-2 rounded-xl border border-white/15 file:mr-3 file:py-1 file:px-3 file:rounded-lg file:border-0 file:bg-purple-600 file:text-white file:text-xs font-semibold"
                  />
                </div>

              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">O pegar URL de imagen de internet:</label>
                <input
                  type="text"
                  placeholder="https://..."
                  value={uploadUrl}
                  onChange={(e) => setUploadUrl(e.target.value)}
                  className="w-full bg-slate-950 border border-white/15 rounded-xl p-2.5 text-xs text-white"
                />
              </div>

              {uploadUrl && (
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center gap-3">
                  <img src={uploadUrl} alt="Preview" className="w-16 h-16 rounded-lg object-cover" />
                  <span className="text-xs text-slate-300 font-semibold">Vista previa de imagen lista para añadir.</span>
                </div>
              )}

              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-extrabold text-xs shadow-lg flex items-center gap-2"
              >
                <Upload className="w-4 h-4" />
                Guardar en Galería del Sistema
              </button>
            </form>
          </div>

          {/* Media Library Gallery Grid */}
          <div className="glass-panel p-6 rounded-3xl border border-white/10 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider font-heading">
              Biblioteca de Fotos ({imageLibrary.length})
            </h3>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {imageLibrary.map(img => (
                <div key={img.id} className="relative rounded-2xl overflow-hidden border border-white/15 group bg-slate-950 flex flex-col justify-between">
                  <img src={img.url} alt={img.title} className="w-full h-36 object-cover" />
                  
                  <div className="p-2.5 bg-slate-900/90 text-xs flex-1 flex flex-col justify-between">
                    <p className="font-bold text-white truncate">{img.title}</p>
                    
                    <div className="flex gap-1.5 mt-2">
                      <button
                        onClick={() => {
                          navigator.clipboard.writeText(img.url);
                          alert('¡Enlace de imagen copiado al portapapeles!');
                        }}
                        className="flex-1 py-1 rounded bg-white/10 hover:bg-white/20 text-[10px] text-slate-300 font-semibold flex items-center justify-center gap-1"
                      >
                        <Copy className="w-3 h-3" />
                        Copiar
                      </button>

                      <button
                        onClick={() => {
                          if (confirm(`¿Eliminar la foto "${img.title}" de la galería?`)) {
                            deleteImageFromLibrary(img.id);
                          }
                        }}
                        className="p-1 rounded bg-rose-500/20 hover:bg-rose-500 text-rose-300 hover:text-white transition"
                        title="Borrar foto"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* TAB 4: BOOKINGS TRACKER */}
      {adminTab === 'bookings' && (
        <div className="glass-panel rounded-3xl border border-white/10 overflow-hidden shadow-xl">
          <div className="p-4 bg-slate-950 border-b border-white/10 flex justify-between items-center">
            <h3 className="text-sm font-bold text-white font-heading">Gestión de Reservas & Contratos de Alquiler</h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-white/5 uppercase text-[10px] font-bold text-slate-400">
                <tr>
                  <th className="p-3">ID Reserva</th>
                  <th className="p-3">Cliente</th>
                  <th className="p-3">Disfraz</th>
                  <th className="p-3">Fechas</th>
                  <th className="p-3">Total</th>
                  <th className="p-3">Estado</th>
                  <th className="p-3 text-right">Cambiar Estado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {bookings.map(b => (
                  <tr key={b.id} className="hover:bg-white/5 transition">
                    <td className="p-3 font-mono font-bold text-amber-400">{b.id}</td>
                    <td className="p-3">
                      <div className="font-bold text-white">{b.customerName}</div>
                      <div className="text-[10px] text-slate-400">{b.customerPhone}</div>
                    </td>
                    <td className="p-3 font-semibold text-slate-200">{b.costumeTitle}</td>
                    <td className="p-3 text-[11px] text-slate-300">
                      {b.startDate} ➔ {b.endDate}
                    </td>
                    <td className="p-3 font-extrabold text-rose-400">{b.totalPrice}€</td>
                    <td className="p-3">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold ${
                        b.status === 'Activo'
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                          : b.status === 'Reservado'
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                          : b.status === 'Devuelto'
                          ? 'bg-slate-500/20 text-slate-300 border border-slate-500/40'
                          : 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                      }`}>
                        {b.status}
                      </span>
                    </td>
                    <td className="p-3 text-right">
                      <select
                        value={b.status}
                        onChange={(e) => updateBookingStatus(b.id, e.target.value)}
                        className="bg-slate-900 border border-white/15 text-xs text-slate-200 p-1.5 rounded-lg focus:outline-none"
                      >
                        <option value="Reservado">Reservado</option>
                        <option value="Activo">Activo (Recogido)</option>
                        <option value="Devuelto">Devuelto</option>
                        <option value="Vencido">Vencido / Demora</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
}
