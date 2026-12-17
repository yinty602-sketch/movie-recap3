export class GitHubService {
  private token = import.meta.env.VITE_GITHUB_TOKEN;
  private repo = import.meta.env.VITE_GITHUB_REPO;

  async uploadRecap(file: File, metadata: any) {
    const base64 = await this.fileToBase64(file);
    const path = `recaps/${Date.now()}-${file.name}`;

    const res = await fetch(
      `https://api.github.com/repos/${this.repo}/contents/${path}`,
      {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${this.token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: `Add recap: ${metadata.title}`,
          content: base64,
        }),
      }
    );

    return res.json();
  }

  private fileToBase64(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve((reader.result as string).split(',')[1]);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }
}

export const githubService = new GitHubService();