// Local FFmpeg service - calls backend API which runs FFmpeg on server
export class FFmpegService {
  private apiUrl = '/api/ffmpeg';

  async extractScenes(videoFile: File, onProgress: (p: number) => void) {
    const formData = new FormData();
    formData.append('video', videoFile);

    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();

      xhr.upload.onprogress = (e) => {
        if (e.lengthComputable) {
          onProgress((e.loaded / e.total) * 30);
        }
      };

      xhr.onprogress = (e) => {
        onProgress(30 + (e.loaded / e.total) * 70);
      };

      xhr.onload = () => {
        if (xhr.status === 200) resolve(JSON.parse(xhr.responseText));
        else reject(new Error('FFmpeg processing failed'));
      };

      xhr.onerror = () => reject(new Error('Network error'));
      xhr.open('POST', `${this.apiUrl}/extract-scenes`);
      xhr.send(formData);
    });
  }

  async generateRecap(scenes: string[], voice: string) {
    const res = await fetch(`${this.apiUrl}/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ scenes, voice }),
    });
    return res.json();
  }
}

export const ffmpegService = new FFmpegService();