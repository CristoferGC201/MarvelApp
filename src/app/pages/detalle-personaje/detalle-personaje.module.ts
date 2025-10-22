// src/app/pages/detalle-personaje/detalle-personaje.module.ts

import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { DetallePersonajePageRoutingModule } from './detalle-personaje-routing.module';

// 🛑 ¡ELIMINA LA IMPORTACIÓN DEL COMPONENTE AQUÍ!
// import { DetallePersonajePage } from './detalle-personaje.page'; 

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    DetallePersonajePageRoutingModule,
  ],

})
export class DetallePersonajePageModule {}