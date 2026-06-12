const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  blue: '\x1b[34m',
  yellow: '\x1b[33m',
  red: '\x1b[31m',
  dim: '\x1b[2m',
};

const icons: Record<string, string> = {
  success: '✅',
  info: 'ℹ️',
  warn: '⚠️',
  error: '❌',
};

export class Logger {
  constructor(public prefix: string) {}

  format(level: 'success' | 'info' | 'warn' | 'error', message: string): string {
    const colorMap: Record<string, string> = {
      success: colors.green,
      info: colors.blue,
      warn: colors.yellow,
      error: colors.red,
    };
    const color = colorMap[level] || colors.reset;
    const icon = icons[level] || '';
    return `${icon} ${color}[${this.prefix}]${colors.reset} ${message}`;
  }

  success(message: string): void {
    console.log(this.format('success', message));
  }

  info(message: string): void {
    console.log(this.format('info', message));
  }

  warn(message: string): void {
    console.log(this.format('warn', message));
  }

  error(message: string): void {
    console.error(this.format('error', message));
  }
}
