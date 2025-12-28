'use client';

import { useState, useEffect } from 'react';
import { PlusCircle, Trash2, TrendingUp, TrendingDown, DollarSign } from 'lucide-react';

export default function BalanceFinanciero() {
  const [ingresos, setIngresos] = useState([]);
  const [gastos, setGastos] = useState([]);
  const [nuevoIngreso, setNuevoIngreso] = useState({ descripcion: '', monto: '' });
  const [nuevoGasto, setNuevoGasto] = useState({ descripcion: '', monto: '', categoria: '' });
  const [loading, setLoading] = useState(true);

  const categorias = [
    'Vivienda', 'Transporte', 'Alimentación', 'Servicios', 
    'Entretenimiento', 'Salud', 'Educación', 'Ropa', 'Otros'
  ];

  // Cargar datos al inicio
  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = async () => {
    try {
      const [resIngresos, resGastos] = await Promise.all([
        fetch('/api/ingresos'),
        fetch('/api/gastos')
      ]);
      
      const dataIngresos = await resIngresos.json();
      const dataGastos = await resGastos.json();
      
      setIngresos(dataIngresos.data || []);
      setGastos(dataGastos.data || []);
    } catch (error) {
      console.error('Error al cargar datos:', error);
    } finally {
      setLoading(false);
    }
  };

  const agregarIngreso = async () => {
    if (!nuevoIngreso.descripcion || !nuevoIngreso.monto) return;

    try {
      const response = await fetch('/api/ingresos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...nuevoIngreso,
          monto: parseFloat(nuevoIngreso.monto)
        })
      });

      const data = await response.json();
      if (data.success) {
        setIngresos([data.data, ...ingresos]);
        setNuevoIngreso({ descripcion: '', monto: '' });
      }
    } catch (error) {
      console.error('Error al agregar ingreso:', error);
    }
  };

  const agregarGasto = async () => {
    if (!nuevoGasto.descripcion || !nuevoGasto.monto || !nuevoGasto.categoria) return;

    try {
      const response = await fetch('/api/gastos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...nuevoGasto,
          monto: parseFloat(nuevoGasto.monto)
        })
      });

      const data = await response.json();
      if (data.success) {
        setGastos([data.data, ...gastos]);
        setNuevoGasto({ descripcion: '', monto: '', categoria: '' });
      }
    } catch (error) {
      console.error('Error al agregar gasto:', error);
    }
  };

  const eliminarIngreso = async (id) => {
    try {
      const response = await fetch(`/api/ingresos?id=${id}`, { method: 'DELETE' });
      const data = await response.json();
      
      if (data.success) {
        setIngresos(ingresos.filter(i => i._id !== id));
      }
    } catch (error) {
      console.error('Error al eliminar ingreso:', error);
    }
  };

  const eliminarGasto = async (id) => {
    try {
      const response = await fetch(`/api/gastos?id=${id}`, { method: 'DELETE' });
      const data = await response.json();
      
      if (data.success) {
        setGastos(gastos.filter(g => g._id !== id));
      }
    } catch (error) {
      console.error('Error al eliminar gasto:', error);
    }
  };

  const totalIngresos = ingresos.reduce((sum, i) => sum + i.monto, 0);
  const totalGastos = gastos.reduce((sum, g) => sum + g.monto, 0);
  const balance = totalIngresos - totalGastos;

  const formatearFecha = (fecha) => {
    return new Date(fecha).toLocaleString('es-CO', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-2xl font-bold text-indigo-900">Cargando...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-indigo-900 mb-8">
          Balance Financiero Personal
        </h1>
        
        {/* Resumen */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total Ingresos</p>
                <p className="text-3xl font-bold text-green-600">${totalIngresos.toFixed(2)}</p>
              </div>
              <TrendingUp className="text-green-600" size={40} />
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total Gastos</p>
                <p className="text-3xl font-bold text-red-600">${totalGastos.toFixed(2)}</p>
              </div>
              <TrendingDown className="text-red-600" size={40} />
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Balance</p>
                <p className={`text-3xl font-bold ${balance >= 0 ? 'text-blue-600' : 'text-red-600'}`}>
                  ${balance.toFixed(2)}
                </p>
              </div>
              <DollarSign className={balance >= 0 ? 'text-blue-600' : 'text-red-600'} size={40} />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Ingresos */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold text-green-700 mb-4">Ingresos</h2>
            
            <div className="space-y-3 mb-4">
              <input
                type="text"
                placeholder="Descripción"
                className="w-full p-2 border border-gray-300 rounded"
                value={nuevoIngreso.descripcion}
                onChange={(e) => setNuevoIngreso({...nuevoIngreso, descripcion: e.target.value})}
              />
              <input
                type="number"
                placeholder="Monto"
                className="w-full p-2 border border-gray-300 rounded"
                value={nuevoIngreso.monto}
                onChange={(e) => setNuevoIngreso({...nuevoIngreso, monto: e.target.value})}
              />
              <button
                onClick={agregarIngreso}
                className="w-full bg-green-600 text-white p-2 rounded hover:bg-green-700 flex items-center justify-center gap-2"
              >
                <PlusCircle size={20} /> Agregar Ingreso
              </button>
            </div>

            <div className="space-y-2 max-h-96 overflow-y-auto">
              {ingresos.map(ingreso => (
                <div key={ingreso._id} className="flex justify-between items-center bg-green-50 p-3 rounded">
                  <div className="flex-1">
                    <p className="font-semibold">{ingreso.descripcion}</p>
                    <p className="text-sm text-gray-600">{formatearFecha(ingreso.fecha)}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-green-700">${ingreso.monto.toFixed(2)}</span>
                    <button onClick={() => eliminarIngreso(ingreso._id)} className="text-red-500 hover:text-red-700">
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Gastos */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold text-red-700 mb-4">Gastos</h2>
            
            <div className="space-y-3 mb-4">
              <input
                type="text"
                placeholder="Descripción"
                className="w-full p-2 border border-gray-300 rounded"
                value={nuevoGasto.descripcion}
                onChange={(e) => setNuevoGasto({...nuevoGasto, descripcion: e.target.value})}
              />
              <input
                type="number"
                placeholder="Monto"
                className="w-full p-2 border border-gray-300 rounded"
                value={nuevoGasto.monto}
                onChange={(e) => setNuevoGasto({...nuevoGasto, monto: e.target.value})}
              />
              <select
                className="w-full p-2 border border-gray-300 rounded"
                value={nuevoGasto.categoria}
                onChange={(e) => setNuevoGasto({...nuevoGasto, categoria: e.target.value})}
              >
                <option value="">Selecciona categoría</option>
                {categorias.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              <button
                onClick={agregarGasto}
                className="w-full bg-red-600 text-white p-2 rounded hover:bg-red-700 flex items-center justify-center gap-2"
              >
                <PlusCircle size={20} /> Agregar Gasto
              </button>
            </div>

            <div className="space-y-2 max-h-96 overflow-y-auto">
              {gastos.map(gasto => (
                <div key={gasto._id} className="flex justify-between items-center bg-red-50 p-3 rounded">
                  <div className="flex-1">
                    <p className="font-semibold">{gasto.descripcion}</p>
                    <p className="text-sm text-gray-600">{gasto.categoria} • {formatearFecha(gasto.fecha)}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-red-700">${gasto.monto.toFixed(2)}</span>
                    <button onClick={() => eliminarGasto(gasto._id)} className="text-red-500 hover:text-red-700">
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}