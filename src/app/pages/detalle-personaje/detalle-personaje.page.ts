// src/app/pages/detalle-personaje/detalle-personaje.page.ts

import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PersonajeService } from 'src/app/services/personaje';
import { Personaje } from 'src/app/interfaces/personaje.interface';
// Asegúrate de importar IonicModule aquí
import { NavController, AlertController, IonicModule } from '@ionic/angular'; 
import { Subscription } from 'rxjs';
// Asegúrate de importar CommonModule para *ngIf y *ngFor
import { CommonModule } from '@angular/common'; 
// Asegúrate de importar FormsModule si lo necesitas (por las dudas)
import { FormsModule } from '@angular/forms'; 

@Component({
  selector: 'app-detalle-personaje',
  templateUrl: './detalle-personaje.page.html',
  styleUrls: ['./detalle-personaje.page.scss'],
  standalone: true, 
  imports: [
    IonicModule,    // 👈 1. Para todos los elementos <ion-*>
    CommonModule,   // 👈 2. Para *ngIf, *ngFor
    FormsModule,    // 👈 3. Si usas ngModel o formularios
  ]
})
export class DetallePersonajePage implements OnInit, OnDestroy {

  personaje: Personaje | undefined;
  indice: number | null = null;
  cargando: boolean = true;
  private personajeSubscription: Subscription | undefined;

  constructor(
    private route: ActivatedRoute,
    private personajeService: PersonajeService,
    private navCtrl: NavController,
    private alertCtrl: AlertController,
    private router: Router
  ) { }

  ngOnInit() {
    // Suscribirse a los parámetros de la ruta para obtener el índice
    this.route.paramMap.subscribe(params => {
      const indiceStr = params.get('indice'); 
      if (indiceStr) {
        this.indice = +indiceStr; // Convertir string a número
        this.cargarDetalle();
      } else {
        // Manejo de error si no hay índice
        this.mostrarErrorYRedirigir('No se encontró el índice del personaje.');
      }
    });
  }

  async cargarDetalle() {
    if (this.indice === null || this.indice < 0) {
      return this.mostrarErrorYRedirigir('Índice inválido.');
    }
    
    this.cargando = true;
    
    // Llamada al método 3.B. del servicio: getPersonaje(indice)
    this.personajeSubscription = this.personajeService.getPersonaje(this.indice)
      .subscribe({
        next: (data) => {
          this.personaje = data;
          this.cargando = false;
          if (!data) {
            this.mostrarErrorYRedirigir('Personaje no encontrado en el índice: ' + this.indice);
          }
        },
        error: async (err) => {
          this.cargando = false;
          this.mostrarErrorYRedirigir('Error al cargar el detalle: ' + err.message);
        }
      });
  }
  
  async mostrarErrorYRedirigir(mensaje: string) {
    const alert = await this.alertCtrl.create({
      header: 'Error',
      message: mensaje,
      buttons: [{
        text: 'OK',
        handler: () => {
          // Redirigir a la página principal de la lista
          this.router.navigateByUrl('/tabs/lista-personajes', { replaceUrl: true });
        }
      }]
    });
    await alert.present();
  }
  
  ngOnDestroy(): void {
    if (this.personajeSubscription) {
      this.personajeSubscription.unsubscribe();
    }
  }

}