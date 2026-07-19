class PackageService {
  constructor() {
    this.packages = [];
    this.availablePackages = [
      { name: 'http', version: '1.0.0', description: 'HTTP client library' },
      { name: 'json', version: '1.1.0', description: 'JSON parser' },
      { name: 'math', version: '2.0.0', description: 'Mathematical utilities' },
      { name: 'string', version: '1.5.0', description: 'String manipulation' },
      { name: 'files', version: '1.2.0', description: 'File system utilities' },
    ];
  }

  async searchPackages(query) {
    return this.availablePackages.filter((pkg) =>
      pkg.name.includes(query.toLowerCase()) || pkg.description.includes(query.toLowerCase())
    );
  }

  async installPackage(packageName, version = 'latest') {
    try {
      const pkg = this.availablePackages.find((p) => p.name === packageName);
      if (pkg) {
        this.packages.push({ ...pkg, installedVersion: version, installedAt: new Date() });
        return { success: true, message: `Installed ${packageName}@${version}` };
      }
      throw new Error('Package not found');
    } catch (error) {
      throw new Error(`Failed to install package: ${error.message}`);
    }
  }

  async removePackage(packageName) {
    try {
      const index = this.packages.findIndex((p) => p.name === packageName);
      if (index !== -1) {
        this.packages.splice(index, 1);
        return { success: true, message: `Removed ${packageName}` };
      }
      throw new Error('Package not found');
    } catch (error) {
      throw new Error(`Failed to remove package: ${error.message}`);
    }
  }

  async updatePackage(packageName, version = 'latest') {
    try {
      const pkg = this.packages.find((p) => p.name === packageName);
      if (pkg) {
        pkg.installedVersion = version;
        pkg.updatedAt = new Date();
        return { success: true, message: `Updated ${packageName} to ${version}` };
      }
      throw new Error('Package not found');
    } catch (error) {
      throw new Error(`Failed to update package: ${error.message}`);
    }
  }

  getInstalledPackages() {
    return this.packages;
  }

  async getPackageInfo(packageName) {
    const pkg = this.availablePackages.find((p) => p.name === packageName);
    return pkg || { error: 'Package not found' };
  }
}

export default new PackageService();
