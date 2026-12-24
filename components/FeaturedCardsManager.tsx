'use client'

import { useState, useEffect } from 'react'
import { Plus, Edit, Trash2, ChevronUp, ChevronDown, Eye, EyeOff } from 'lucide-react'
import { supabase } from '../lib/supabase'

interface FeaturedCard {
  id: string
  position: number
  enabled: boolean
  card_type: string
  section: 'hero' | 'bento'
  product_id: string
  product_name: string
  product_description: string
  price: number
  currency: string
  image_url: string
  badge_text: string
  badge_color: string
  badge_text_secondary?: string
  badge_color_secondary?: string
  card_size: string
  background_color: string
  text_color: string
  features?: string
  original_price?: number
  discount_percentage?: number
  button_text: string
  button_style: string
}

export default function FeaturedCardsManager() {
  const [cards, setCards] = useState<FeaturedCard[]>([])
  const [loading, setLoading] = useState(true)
  const [editingCard, setEditingCard] = useState<FeaturedCard | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState<Partial<FeaturedCard>>({
    section: 'bento',
    card_type: 'product',
    product_id: '',
    product_name: '',
    product_description: '',
    price: 0,
    currency: 'RWF',
    image_url: '',
    badge_text: '',
    badge_color: 'blue',
    card_size: 'medium',
    background_color: '#F4F4F5',
    text_color: '#09090B',
    button_text: 'Add to Cart',
    button_style: 'primary',
    enabled: true
  })

  useEffect(() => {
    fetchCards()
  }, [])

  const fetchCards = async () => {
    setLoading(true)
    const { data, error } = await supabase
      .from('featured_cards')
      .select('*')
      .order('position')
    
    if (data && !error) {
      setCards(data)
    }
    setLoading(false)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (editingCard) {
      // Update existing card
      const { error } = await supabase
        .from('featured_cards')
        .update(formData)
        .eq('id', editingCard.id)
      
      if (!error) {
        alert('Card updated successfully!')
        resetForm()
        fetchCards()
      } else {
        alert('Error updating card: ' + error.message)
      }
    } else {
      // Create new card
      const newCard = {
        ...formData,
        position: cards.length
      }
      
      const { error } = await supabase
        .from('featured_cards')
        .insert([newCard])
      
      if (!error) {
        alert('Card created successfully!')
        resetForm()
        fetchCards()
      } else {
        alert('Error creating card: ' + error.message)
      }
    }
  }

  const handleEdit = (card: FeaturedCard) => {
    setEditingCard(card)
    setFormData(card)
    setShowForm(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this card?')) return
    
    const { error } = await supabase
      .from('featured_cards')
      .delete()
      .eq('id', id)
    
    if (!error) {
      fetchCards()
    } else {
      alert('Error deleting card: ' + error.message)
    }
  }

  const toggleEnabled = async (id: string, enabled: boolean) => {
    const { error } = await supabase
      .from('featured_cards')
      .update({ enabled: !enabled })
      .eq('id', id)
    
    if (!error) {
      fetchCards()
    }
  }

  const moveCard = async (id: string, direction: 'up' | 'down') => {
    const index = cards.findIndex(c => c.id === id)
    if ((direction === 'up' && index === 0) || (direction === 'down' && index === cards.length - 1)) return
    
    const newIndex = direction === 'up' ? index - 1 : index + 1
    const newCards = [...cards]
    ;[newCards[index], newCards[newIndex]] = [newCards[newIndex], newCards[index]]
    
    await Promise.all(newCards.map((c, i) =>
      supabase.from('featured_cards').update({ position: i }).eq('id', c.id)
    ))
    
    fetchCards()
  }

  const resetForm = () => {
    setFormData({
      section: 'bento',
      card_type: 'product',
      product_id: '',
      product_name: '',
      product_description: '',
      price: 0,
      currency: 'RWF',
      image_url: '',
      badge_text: '',
      badge_color: 'blue',
      card_size: 'medium',
      background_color: '#F4F4F5',
      text_color: '#09090B',
      button_text: 'Add to Cart',
      button_style: 'primary',
      enabled: true
    })
    setEditingCard(null)
    setShowForm(false)
  }

  if (loading) return <div className="p-6">Loading...</div>

  return (
    <div className="bg-white rounded-lg border p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-xl font-medium">Featured Cards Manager</h2>
          <p className="text-sm text-gray-500 mt-1">Manage hero and bento product cards</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="bg-black text-white px-4 py-2 rounded flex items-center gap-2 hover:bg-gray-800"
        >
          <Plus className="w-4 h-4" />
          Add Card
        </button>
      </div>

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6">
            <h3 className="text-lg font-medium mb-4">
              {editingCard ? 'Edit Featured Card' : 'Add New Featured Card'}
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Section</label>
                  <select
                    value={formData.section}
                    onChange={(e) => setFormData({ ...formData, section: e.target.value as 'hero' | 'bento' })}
                    className="w-full p-2 border rounded"
                    required
                  >
                    <option value="hero">Hero Section</option>
                    <option value="bento">Bento Grid</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Card Size</label>
                  <select
                    value={formData.card_size}
                    onChange={(e) => setFormData({ ...formData, card_size: e.target.value })}
                    className="w-full p-2 border rounded"
                  >
                    <option value="wide">Wide (6 cols) — text left, image right</option>
                    <option value="tall">Tall (4 cols, 2 rows) — dark spotlight</option>
                    <option value="compact">Compact (2 cols) — small card</option>
                    <option value="horizontal">Horizontal (4 cols) — side by side</option>
                    <option value="small">Small legacy (2 cols)</option>
                    <option value="medium">Medium legacy (4 cols)</option>
                    <option value="large">Large legacy (6 cols)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Product ID</label>
                <input
                  type="text"
                  value={formData.product_id}
                  onChange={(e) => setFormData({ ...formData, product_id: e.target.value })}
                  className="w-full p-2 border rounded"
                  placeholder="e.g., apple-watch-series-9"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Product Name</label>
                <input
                  type="text"
                  value={formData.product_name}
                  onChange={(e) => setFormData({ ...formData, product_name: e.target.value })}
                  className="w-full p-2 border rounded"
                  placeholder="e.g., Apple Watch Series 9"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Description</label>
                <textarea
                  value={formData.product_description}
                  onChange={(e) => setFormData({ ...formData, product_description: e.target.value })}
                  className="w-full p-2 border rounded"
                  rows={2}
                  placeholder="Short product description"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Price</label>
                  <input
                    type="number"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })}
                    className="w-full p-2 border rounded"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Currency</label>
                  <select
                    value={formData.currency}
                    onChange={(e) => setFormData({ ...formData, currency: e.target.value })}
                    className="w-full p-2 border rounded"
                  >
                    <option value="RWF">RWF</option>
                    <option value="USD">USD</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Image URL</label>
                <input
                  type="text"
                  value={formData.image_url}
                  onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                  className="w-full p-2 border rounded"
                  placeholder="/images/product.png"
                  required
                />
                {formData.image_url && (
                  <img src={formData.image_url} alt="Preview" className="mt-2 w-32 h-32 object-cover rounded" />
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Badge Text</label>
                  <input
                    type="text"
                    value={formData.badge_text}
                    onChange={(e) => setFormData({ ...formData, badge_text: e.target.value })}
                    className="w-full p-2 border rounded"
                    placeholder="BESTSELLER"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Badge Color</label>
                  <select
                    value={formData.badge_color}
                    onChange={(e) => setFormData({ ...formData, badge_color: e.target.value })}
                    className="w-full p-2 border rounded"
                  >
                    <option value="green">Green</option>
                    <option value="blue">Blue</option>
                    <option value="orange">Orange</option>
                    <option value="red">Red</option>
                    <option value="black">Black</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Background Color</label>
                  <input
                    type="text"
                    value={formData.background_color}
                    onChange={(e) => setFormData({ ...formData, background_color: e.target.value })}
                    className="w-full p-2 border rounded"
                    placeholder="#F4F4F5"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Button Text</label>
                  <input
                    type="text"
                    value={formData.button_text}
                    onChange={(e) => setFormData({ ...formData, button_text: e.target.value })}
                    className="w-full p-2 border rounded"
                    placeholder="Add to Cart"
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-black text-white py-2 rounded hover:bg-gray-800"
                >
                  {editingCard ? 'Update Card' : 'Create Card'}
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  className="flex-1 border py-2 rounded hover:bg-gray-50"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Cards List */}
      <div className="space-y-3">
        {cards.length === 0 ? (
          <p className="text-gray-500 text-center py-8">No featured cards yet. Add one to get started!</p>
        ) : (
          cards.map((card, index) => (
            <div
              key={card.id}
              className={`border rounded-lg p-4 ${!card.enabled ? 'opacity-50 bg-gray-50' : ''}`}
            >
              <div className="flex items-center gap-4">
                {/* Preview Image */}
                <img
                  src={card.image_url}
                  alt={card.product_name}
                  className="w-16 h-16 object-cover rounded"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement
                    target.src = 'https://via.placeholder.com/64'
                  }}
                />

                {/* Card Info */}
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-medium">{card.product_name}</h3>
                    <span className="text-xs px-2 py-0.5 rounded bg-gray-200">{card.section}</span>
                    {card.badge_text && (
                      <span className={`text-xs px-2 py-0.5 rounded text-white ${
                        card.badge_color === 'green' ? 'bg-green-600' :
                        card.badge_color === 'blue' ? 'bg-blue-600' :
                        card.badge_color === 'orange' ? 'bg-orange-600' :
                        card.badge_color === 'red' ? 'bg-red-600' :
                        'bg-black'
                      }`}>
                        {card.badge_text}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-600 font-medium">
                    {card.price.toLocaleString()} {card.currency}
                  </p>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => toggleEnabled(card.id, card.enabled)}
                    className="p-2 hover:bg-gray-100 rounded"
                    title={card.enabled ? 'Disable' : 'Enable'}
                  >
                    {card.enabled ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                  </button>
                  <button
                    onClick={() => moveCard(card.id, 'up')}
                    disabled={index === 0}
                    className="p-2 hover:bg-gray-100 rounded disabled:opacity-30"
                  >
                    <ChevronUp className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => moveCard(card.id, 'down')}
                    disabled={index === cards.length - 1}
                    className="p-2 hover:bg-gray-100 rounded disabled:opacity-30"
                  >
                    <ChevronDown className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleEdit(card)}
                    className="p-2 hover:bg-gray-100 rounded text-blue-600"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(card.id)}
                    className="p-2 hover:bg-gray-100 rounded text-red-600"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
