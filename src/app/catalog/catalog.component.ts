import { CommonModule } from '@angular/common';
import { Component, OnInit, signal } from '@angular/core';
import { loadRemoteModule } from '../shared/remote-loader';

@Component({
  selector: 'app-catalog',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './catalog.component.html',
  styleUrls: ['./catalog.component.scss']
})
export class CatalogComponent implements OnInit {
  loading = signal(true);
  error = signal('');
  title = signal('Remote Product Catalog');

  private readonly remoteName = 'enterprise_product_catalog';
  private readonly remoteEntry = 'http://localhost:4200/remoteEntry.js';
  private readonly exposedModule = './RemoteEntry';

  ngOnInit(): void {
    this.loadRemote();
  }

  private async loadRemote(): Promise<void> {
    try {
      const remote = await loadRemoteModule<{ mount: (rootElementId: string) => Promise<void> }>(
        this.remoteName,
        this.remoteEntry,
        this.exposedModule
      );

      await remote.mount('remote-catalog-host');
    } catch (error) {
      this.error.set(error instanceof Error ? error.message : String(error));
    } finally {
      this.loading.set(false);
    }
  }
}
