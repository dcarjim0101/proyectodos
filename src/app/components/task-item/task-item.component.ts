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
export class TaskItemComponent implements AfterViewInit {

  @Input() tarea!: Productos;

  // Avisa a la página de que hay que borrar este producto
  @Output() eliminar = new EventEmitter<number>();

  private gesture?: Gesture;

  // 2. Obtenemos una referencia al elemento #card del HTML
  @ViewChild('card', { read: ElementRef }) card!: ElementRef;

  // 3. Inyectamos el GestureController
  constructor(private gestureCtrl: GestureController) { }

  // 4. Este método se ejecuta cuando la vista ya está lista
  ngAfterViewInit() {
    // 5. Creamos el gesto
    const gesture: Gesture = this.gestureCtrl.create({
      el: this.card.nativeElement, // El elemento al que se aplica el gesto
      gestureName: 'swipe-delete',
      threshold: 15, // Mínimo de píxeles para que el gesto empiece
      onMove: ev => {
        // Mueve la tarjeta horizontalmente siguiendo el dedo del usuario
        // Solo permitimos mover hacia la izquierda (valor negativo)
        if (ev.deltaX < 0) {
          this.card.nativeElement.style.transform = `translateX(${ev.deltaX}px)`;
        }
      },
      onEnd: ev => {
        // Al levantar el dedo, decidimos qué hacer
        const swipeThreshold = this.card.nativeElement.offsetWidth * 0.4; // 40% del ancho

        if (Math.abs(ev.deltaX) > swipeThreshold) {
          // Si se ha deslizado lo suficiente, lo movemos fuera de la pantalla
          this.card.nativeElement.style.transform = `translateX(-100%)`;
          console.log(`¡Eliminar tarea ${this.tarea.id}!`);
          // Aquí iría la lógica para eliminar la tarea de verdad
        } else {
          // Si no, devolvemos la tarjeta a su posición original con una animación
          this.card.nativeElement.style.transition = '.2s ease-out';
          this.card.nativeElement.style.transform = `translateX(0px)`;
        }
      },
    });

    // 6. Activamos el gesto
    gesture.enable(true);
  }

  ngOnDestroy() {
    this.gesture?.destroy();
  }

  mostrarDetalles() {
    console.log('Datos de la tarea:', this.tarea);
  }
}