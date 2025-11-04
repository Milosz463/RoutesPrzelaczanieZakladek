import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-ciag',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './ciag.component.html',
  styleUrl: './ciag.component.css'
})
export class CiagComponent {
a=0
b=0
c=0
wynik='';
tab:number[]=[]
liczCiag(){
  this.tab[0]=this.a
  for(let i=1;i<this.c;i++){
      this.tab[i]=this.tab[i-1]+this.b

      this.wynik=this.tab.join(' ')
  }
}
}
