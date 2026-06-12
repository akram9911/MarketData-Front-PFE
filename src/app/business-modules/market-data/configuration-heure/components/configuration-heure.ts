import { Component, OnInit } from "@angular/core";
import { MatSnackBar } from "@angular/material/snack-bar";
import { finalize } from "rxjs/operators";
import { ConfigurationHeureService } from "../Services/configuration-heure.service";

export interface SchedulerJobConfig {
  id: number;
  jobKey: string;
  jobName: string;
  isEnabled: boolean;
  hour: number;
  minute: number;
  timeZoneId: string;
  timeoutSeconds: number;
  updatedAt: string;
}

@Component({
  selector: "app-configuration-heure",
  templateUrl: "./configuration-heure.html",
  styleUrls: ["./configuration-heure.scss"],
})
export class ConfigurationHeureComponent implements OnInit {
  isLoading = false;
  isSaving = false;

  jobs: SchedulerJobConfig[] = [];
  selectedJobId: number | null = null;
  selectedJob: SchedulerJobConfig | null = null;

  hours = Array.from({ length: 24 }, (_, i) => i);
  minutes = Array.from({ length: 60 }, (_, i) => i);

  constructor(
    private configurationHeureService: ConfigurationHeureService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadJobs();
  }

  loadJobs(): void {
    this.isLoading = true;

    this.configurationHeureService
      .getConfigs()
      .pipe(finalize(() => (this.isLoading = false)))
      .subscribe({
        next: (res) => (this.jobs = res || []),
        error: (err) => {
          console.error(err);
          this.snackBar.open("Erreur lors du chargement des jobs ❌", "OK", {
            duration: 4000,
          });
        },
      });
  }

  onJobChange(jobId: number): void {
    this.selectedJob = this.jobs.find((x) => x.id === Number(jobId)) || null;
  }

  save(): void {
    if (!this.selectedJob) return;

    const request = {
      isEnabled: this.selectedJob.isEnabled,
      hour: Number(this.selectedJob.hour),
      minute: Number(this.selectedJob.minute),
      timeoutSeconds: Number(this.selectedJob.timeoutSeconds),
    };

    this.isSaving = true;

    this.configurationHeureService
      .updateConfig(this.selectedJob.id, request)
      .pipe(finalize(() => (this.isSaving = false)))
      .subscribe({
        next: () => {
          this.snackBar.open("Configuration mise à jour avec succès ✅", "OK", {
            duration: 3000,
          });
          this.loadJobs();
        },
        error: (err) => {
          console.error(err);
          this.snackBar.open("Erreur lors de la sauvegarde ❌", "OK", {
            duration: 5000,
          });
        },
      });
  }
}