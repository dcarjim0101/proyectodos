import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import {
  IonButtons, IonIcon, IonHeader, IonToolbar, IonTitle, IonContent,
  IonGrid, IonRow, IonCol, IonButton, IonInput, IonList, IonItem,
  IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonSkeletonText,
  ToastController, AlertController, ModalController
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { settingsOutline, trash, create } from 'ionicons/icons';
import { TaskItemComponent } from '../components/task-item/task-item.component';
import { Productos } from '../interfaces/productos';
import { DetalleModalComponent } from '../components/detalle-modal/detalle-modal.component';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    IonButtons,
    IonIcon,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonGrid,
    IonRow,
    IonCol,
    IonButton,
    IonInput,
    IonList,
    IonItem,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonSkeletonText,
    TaskItemComponent
  ]
})
export class HomePage {

  // Empezamos con la lista vacía y "cargando" activado
  public listaDeProductos: Productos[] = [];
  public cargando: boolean = true;

  // Objeto enlazado al formulario
  public nuevoProducto: Productos = {
    id: 0,
    titulo: '',
    completada: false,
    precio: 0
  };

  constructor(
    private toastController: ToastController,
    private alertController: AlertController,
    private modalController: ModalController,
    private cdr: ChangeDetectorRef
  ) {
    addIcons({ settingsOutline, trash, create });

    // Simulamos una carga de datos de 2 segundos
    setTimeout(() => {
      const productosIniciales: Productos[] = [
        { id: 1, titulo: 'manzanas', completada: true, precio: 5 },
        { id: 2, titulo: 'arandanos', completada: true, precio: 2 },
        { id: 3, titulo: 'naranjas', completada: false, precio: 4 },
        { id: 4, titulo: 'albaricoques', completada: false, precio: 3.8 },
        { id: 5, titulo: 'platanos', completada: false, precio: 3 },
        { id: 6, titulo: 'granadas', completada: true, precio: 3.8 },
        { id: 7, titulo: 'aguacates', completada: false, precio: 9 },
        { id: 8, titulo: 'kiwis', completada: true, precio: 9.5 },
        { id: 9, titulo: 'peras', completada: false, precio: 6 }
      ];

        // Se añaden detrás de los que el usuario haya podido crear mientras cargaba
      this.listaDeProductos = [...this.listaDeProductos, ...productosIniciales];
      this.cargando = false;
      this.cdr.markForCheck(); // avisa a Angular de que hay que repintar
    }, 2000);
    }

  agregarProducto() {
    // No hacemos nada si el nombre está vacío o el precio no es válido
    if (this.nuevoProducto.titulo.trim().length === 0 || Number(this.nuevoProducto.precio) <= 0) {
      return;
    }

    const productoParaAnadir: Productos = {
      ...this.nuevoProducto,
      titulo: this.nuevoProducto.titulo.trim(),
      precio: Number(this.nuevoProducto.precio),
      id: Date.now()
    };

    // Lo añadimos al principio de la lista
    this.listaDeProductos.unshift(productoParaAnadir);

    // Reseteamos el formulario
    this.nuevoProducto = { id: 0, titulo: '', completada: false, precio: 0 };
  }

  // Se ejecuta cuando una tarjeta se desliza lo suficiente hacia la izquierda
  eliminarProducto(id: number) {
    this.listaDeProductos = this.listaDeProductos.filter(p => p.id !== id);
  }

  // IMPLEMENTANDO TOASTS
  async mostrarToast() {
    const toast = await this.toastController.create({
      message: '¡Hola! Esto es una notificación Toast.',
      duration: 2000,
      position: 'bottom',
      color: 'success',
      buttons: ['OK']
    });
    await toast.present();
  }

  // IMPLEMENTANDO ALERTAS
  async mostrarAlertaSimple() {
    const alert = await this.alertController.create({
      header: 'Información',
      subHeader: 'Mensaje importante',
      message: 'Esto es una alerta que requiere atención.',
      buttons: ['Entendido']
    });
    await alert.present();
  }

  async mostrarAlertaConfirmacion() {
    const alert = await this.alertController.create({
      header: '¿Estás seguro?',
      message: 'Esta acción no se puede deshacer.',
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel',
          handler: () => { console.log('Cancelado'); }
        },
        {
          text: 'Eliminar',
          role: 'confirm',
          handler: () => {
            console.log('Confirmado: Elemento eliminado');
            // Aquí llamaríamos a la lógica de borrado
          }
        }
      ]
    });
    await alert.present();
  }

  async abrirModal() {
    const modal = await this.modalController.create({
      component: DetalleModalComponent,
      componentProps: {
        mensaje: 'Este mensaje viene de la Home'
      }
    });

    await modal.present();

    const { data, role } = await modal.onDidDismiss();

    if (role === 'confirm') {
      console.log('Modal cerrado. Datos recibidos:', data);
    }
  }
}