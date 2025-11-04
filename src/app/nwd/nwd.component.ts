import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-nwd',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './nwd.component.html',
  styleUrl: './nwd.component.css'
})
export class NwdComponent {
a=0;
b=0;
nwd=0
obliczNWD(){
  
  while(this.a!=this.b)

    if(this.a>this.b)
      this.a=this.a-this.b
    else
      this.b=this.b-this.a
    
  
 this.nwd=this.a
}
}
