import { Component } from "@angular/core";

@Component({
    selector:'app-product',
    templateUrl:'./product.component.html',
    styleUrls:['./product.component.scss']


})
export class ProductComponent{
productName:string="Samsung M31"
productId:string="s-4568"

userInfo={
    fname:"jhon",
    lname:"Doe",
    email:"Jhon@gmail.com",
    contact:9876543210,
    nativeplace:"pune",
    profile:"Fullstack Developer"
}
skills:string[]=["js","ts","Ang","Rxjs","Ngrx"]
companyName:string="Tata"
model:string="tataPunch"

carInfo={
    cname:"punch",
    price:"8lakh",
    location:"pune",
    contact:9876543210,
  
}
cars:string[]=["punch","harrier","nexon",]
}