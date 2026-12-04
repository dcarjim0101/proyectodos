import {
  Component, Input, Output, EventEmitter,
  ViewChild, ElementRef, AfterViewInit, OnDestroy
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Productos } from '../../interfaces/productos';
import {
  IonCard, IonItem, IonCheckbox, IonLabel, IonButton,
  GestureController, Gesture
} from '@ionic/angular';

@Component({
  selector: 'app-task-item',
  templateUrl: './task-item.component.html',
  styleUrls: ['./task-item.component.scss'],
  standalone: true,
  imports: [CommonModule, IonCard, IonItem, IonCheckbox, IonLabel, IonButton]
})
export class TaskItemComponent implements AfterViewInit, OnDestroy {

  @Input() tarea!: Productos;

  // Avisa a la página de que hay que borrar este producto
  @Output() eliminar = new EventEmitter<number>();

  // Referencia al elemento #card del HTML
  @ViewChild('card', { read: ElementRef }) card!: ElementRef;

  private gesture?: Gesture;

  constructor(private gestureCtrl: GestureController) { }

  ngAfterViewInit() {
    const el = this.card.nativeElement as HTMLElement;

    this.gesture = this.gestureCtrl.create({
      el,
      gestureName: 'swipe-delete',
      threshold: 15,
      onStart: () => {
        // Mientras arrastramos no queremos animación, para que siga al dedo
        el.style.transition = 'none';
      },
      onMove: ev => {
        // Solo permitimos mover hacia la izquierda
        if (ev.deltaX < 0) {
          el.style.transform = `translateX(${ev.deltaX}px)`;
        }
      },
      onEnd: ev => {
        const swipeThreshold = el.offsetWidth * 0.4; // 40% del ancho
        el.style.transition = '.2s ease-out';

        if (ev.deltaX < 0 && Math.abs(ev.deltaX) > swipeThreshold) {
          // Se ha deslizado lo suficiente: sacamos la tarjeta y avisamos
          el.style.transform = 'translateX(-100%)';
          setTimeout(() => this.eliminar.emit(this.tarea.id), 200);
        } else {
          // Si no, vuelve a su sitio
          el.style.transform = 'translateX(0px)';
        }
      },
    });

    this.gesture.enable(true);
  }

  ngOnDestroy() {
    this.gesture?.destroy();
  }

  mostrarDetalles() {
    console.log('Datos de la tarea:', this.tarea);
  }
}