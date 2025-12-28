import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Gasto from '@/models/Gasto';

// GET - Obtener todos los gastos
export async function GET() {
  try {
    await dbConnect();
    const gastos = await Gasto.find({}).sort({ fecha: -1 });
    return NextResponse.json({ success: true, data: gastos });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}

// POST - Crear un nuevo gasto
export async function POST(request) {
  try {
    await dbConnect();
    const body = await request.json();
    const gasto = await Gasto.create(body);
    return NextResponse.json({ success: true, data: gasto }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}

// DELETE - Eliminar un gasto
export async function DELETE(request) {
  try {
    await dbConnect();
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    const deletedGasto = await Gasto.findByIdAndDelete(id);
    
    if (!deletedGasto) {
      return NextResponse.json({ success: false, error: 'Gasto no encontrado' }, { status: 404 });
    }
    
    return NextResponse.json({ success: true, data: deletedGasto });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}