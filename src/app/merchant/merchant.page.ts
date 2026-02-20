import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { QRCodeComponent } from 'angularx-qrcode';

@Component({
  selector: 'app-merchant',
  templateUrl: './merchant.page.html',
  styleUrls: ['./merchant.page.scss'],
  standalone: true,
  imports: [
    IonicModule,
    CommonModule,
    FormsModule,
    QRCodeComponent
  ]
})
export class MerchantPage {

  merchantName: string = 'Bakso Pak Kumis';
  nominal: number = 0;
  qrData: string = '';

  generateQR() {

  console.log("Nominal saat generate:", this.nominal);

  if (this.nominal > 0) {
    this.qrData = JSON.stringify({
      merchant: this.merchantName,
      harga: this.nominal
    });

    console.log("QR Data:", this.qrData);
  }

}


}
