import { Component } from '@angular/core';
import { IonicModule, AlertController, ToastController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { BarcodeScanner } from '@capacitor-mlkit/barcode-scanning';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule],
})
export class HomePage {

  // 1. STATE AWAL (Simulasi Database)
  saldo = 100000;
  history: any[] = [];

  constructor(
    private alertCtrl: AlertController,
    private toastCtrl: ToastController
  ) {}

  // 2. FUNGSI SCAN QRIS (AI Integration)
  async scanQR() {

  const alert = await this.alertCtrl.create({
    header: 'Simulasi Scan QR',
    inputs: [
      {
        name: 'qrdata',
        type: 'text',
        placeholder: 'Paste isi QR di sini'
      }
    ],
    buttons: [
      {
        text: 'Batal',
        role: 'cancel'
      },
      {
        text: 'Bayar',
        handler: (data) => {
          if (data.qrdata) {
            this.prosesPembayaran(data.qrdata);
          }
        }
      }
    ]
  });

  await alert.present();
}


  // 3. LOGIKA PEMBAYARAN (Clone Logic)
  async prosesPembayaran(data: string) {

  const parsed = JSON.parse(data);

  const merchant = parsed.merchant;
  const bayar = parsed.harga;

  if (this.saldo >= bayar) {

    this.saldo -= bayar;

    this.history.unshift({
      waktu: new Date().toLocaleTimeString(),
      nominal: bayar
    });

    this.tampilkanToast(`Berhasil bayar ke ${merchant}`, 'success');

  } else {
    this.tampilkanToast('Saldo tidak cukup!', 'danger');
  }
}

  async tampilkanToast(msg: string, color: string) {

    const toast = await this.toastCtrl.create({
      message: msg,
      duration: 2000,
      color: color,
      position: 'top'
    });

    toast.present();
  }
}
