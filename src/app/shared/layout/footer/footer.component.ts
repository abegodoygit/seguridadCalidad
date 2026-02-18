import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Constantes } from 'src/app/core/constants/constantes';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent {

  NOM_OEFA = Constantes.CONF_OEFA;
  public today: number = Date.now();
}
