import { ChangeDetectorRef, Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Service1 } from '../service1';

@Component({
  selector: 'app-single-lsit-view',
  standalone: true,
  imports: [],
  templateUrl: './single-lsit-view.html',
  styleUrl: './single-lsit-view.css',
})
export class SingleLsitView {
  singleproduct: any;
  constructor(private route: ActivatedRoute, private service1: Service1, private cdr: ChangeDetectorRef) { }
  ngOnInit() {
    //parameter mapping
    const productid = this.route.snapshot.paramMap.get('titleid');
    if (productid) {
      this.service1.getsingleProducts(productid).subscribe((data) => {
        this.singleproduct = data;
        console.log(data)
        this.cdr.detectChanges()
      });
    }
  }
} 
