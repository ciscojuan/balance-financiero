import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Ingreso from '@/models/Ingreso';

// GET - Obtener todos los ingresos
export async function GET() {
  try {
    await dbConnect();
    const ingresos = await Ingreso.find({}).sort({ fecha: -1 });
    return NextResponse.json({ success: true, data: ingresos });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}

// POST - Crear un nuevo ingreso
export async function POST(request) {
  try {
    await dbConnect();
    const body = await request.json();
    const ingreso = await Ingreso.create(body);
    return NextResponse.json({ success: true, data: ingreso }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}

// DELETE - Eliminar un ingreso
export async function DELETE(request) {
  try {
    await dbConnect();
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    const deletedIngreso = await Ingreso.findByIdAndDelete(id);
    
    if (!deletedIngreso) {
      return NextResponse.json({ success: false, error: 'Ingreso no encontrado' }, { status: 404 });
    }
    
    return NextResponse.json({ success: true, data: deletedIngreso });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}