import { Injectable } from "@angular/core";
import { MatLegacySnackBar as MatSnackBar } from "@angular/material/legacy-snack-bar";
import * as signalR from "@aspnet/signalr";

@Injectable({
  providedIn: "root",
})
export class SignalrService {
  private hubConnection: signalR.HubConnection;

  constructor(private snack: MatSnackBar) {}

  public startConnection = () => {
    this.hubConnection = new signalR.HubConnectionBuilder()
      .withUrl("http://localhost:50883/notifications", {
        skipNegotiation: true,
        transport: signalR.HttpTransportType.WebSockets,
      })
      .build();
    this.hubConnection
      .start()
      .then(() => console.log("Connection started"))
      .catch((err) => console.log("Error while starting connection: " + err));
  }

  public startNotificationListener = () => {
    this.hubConnection.on("notification", (data) => {
      this.snack.open(data, "", {
        duration: 50000,
        horizontalPosition: "right",
        verticalPosition: "top",
      });
    });
  }

  public sendNotificationBroadcast(msg: string) {
    this.hubConnection.invoke("SendNotification", msg).catch((err) => {
      console.error(err);
    });
  }
}
