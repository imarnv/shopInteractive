export interface Product {
  id: string
  name: string
  category: string
  price: number
  image: string
  specs: Record<string, string>
  rating: number
  inStock: boolean
}

export const products: Product[] = [
  {
    id: "1",
    name: "DDR5 64GB RAM Kit",
    category: "RAM",
    price: 24999,
    image: "/ddr5-ram-memory-module.jpg",
    specs: {
      capacity: "64GB",
      type: "DDR5",
      speed: "6000MHz",
      latency: "CAS 30",
    },
    rating: 4.8,
    inStock: true,
  },
  {
    id: "2",
    name: "Samsung 990 Pro SSD 2TB",
    category: "SSD",
    price: 15999,
    image: "/samsung-ssd-storage-drive.jpg",
    specs: {
      capacity: "2TB",
      interface: "NVMe",
      speed: "7100MB/s",
      form_factor: "M.2 2280",
    },
    rating: 4.9,
    inStock: true,
  },
  {
    id: "3",
    name: "Intel Core i9-14900K",
    category: "CPU",
    price: 49999,
    image: "/intel-core-processor-cpu.jpg",
    specs: {
      cores: "24C/32T",
      clock: "3.2-6.2GHz",
      tdp: "253W",
      socket: "LGA1700",
    },
    rating: 4.7,
    inStock: true,
  },
  {
    id: "4",
    name: "RTX 4090 Graphics Card",
    category: "GPU",
    price: 159999,
    image: "/nvidia-rtx-graphics-card-gpu.jpg",
    specs: {
      memory: "24GB GDDR6X",
      cores: "16384 CUDA",
      power: "575W",
      interface: "PCIe 4.0",
    },
    rating: 4.9,
    inStock: false,
  },
  {
    id: "5",
    name: "WD Black 4TB HDD",
    category: "HDD",
    price: 8499,
    image: "/wd-black-hard-drive-storage.jpg",
    specs: {
      capacity: "4TB",
      rpm: "7200 RPM",
      cache: "256MB",
      interface: "SATA III",
    },
    rating: 4.6,
    inStock: true,
  },
  {
    id: "6",
    name: "ASUS ROG Motherboard",
    category: "Motherboard",
    price: 37999,
    image: "/asus-motherboard-computer-component.jpg",
    specs: {
      socket: "LGA1700",
      chipset: "Z890",
      memory: "DDR5",
      form_factor: "ATX",
    },
    rating: 4.7,
    inStock: true,
  },
]

export const categories = ["All", "CPU", "GPU", "RAM", "SSD", "HDD", "Motherboard"]
