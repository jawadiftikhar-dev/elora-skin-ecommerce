import type { Order, Product } from '../types';

export const realisedOrders = (orders: Order[]) => orders.filter((order) => order.status !== 'cancelled');

export const totalRevenue = (orders: Order[]) =>
  realisedOrders(orders).reduce((sum, order) => sum + order.total, 0);

export const averageOrderValue = (orders: Order[]) => {
  const realised = realisedOrders(orders);
  return realised.length ? Math.round(totalRevenue(realised) / realised.length) : 0;
};

export const ordersByStatus = (orders: Order[]) => {
  const map = new Map<string, number>();
  orders.forEach((order) => map.set(order.status, (map.get(order.status) ?? 0) + 1));
  return Array.from(map.entries()).map(([status, count]) => ({ status, count }));
};

export const getSalesSeries = (orders: Order[], days = 30) => {
  const dates = realisedOrders(orders).map((order) => new Date(order.createdAt).getTime());
  const end = dates.length ? new Date(Math.max(...dates)) : new Date();
  const start = new Date(end);
  start.setDate(start.getDate() - (days - 1));
  start.setHours(0, 0, 0, 0);

  return Array.from({ length: days }, (_, index) => {
    const day = new Date(start);
    day.setDate(start.getDate() + index);
    const key = day.toISOString().slice(0, 10);
    const dayOrders = realisedOrders(orders).filter((order) => order.createdAt.slice(0, 10) === key);
    return {
      key,
      label: day.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }),
      revenue: dayOrders.reduce((sum, order) => sum + order.total, 0),
      orders: dayOrders.length,
    };
  });
};

export const getCategoryRevenue = (orders: Order[], products: Product[]) => {
  const map = new Map<string, number>();
  realisedOrders(orders).forEach((order) => {
    order.items.forEach((item) => {
      const product = products.find((entry) => entry.id === item.productId);
      const category = product?.category ?? 'other';
      map.set(category, (map.get(category) ?? 0) + item.price * item.quantity);
    });
  });
  return Array.from(map.entries())
    .map(([category, revenue]) => ({ category, revenue }))
    .sort((a, b) => b.revenue - a.revenue);
};

export const getTopProducts = (orders: Order[], limit = 5) => {
  const map = new Map<string, { name: string; quantity: number; revenue: number; image: string; slug: string }>();
  realisedOrders(orders).forEach((order) => {
    order.items.forEach((item) => {
      const current = map.get(item.productId) ?? { name: item.name, quantity: 0, revenue: 0, image: item.image, slug: item.slug };
      current.quantity += item.quantity;
      current.revenue += item.price * item.quantity;
      map.set(item.productId, current);
    });
  });
  return Array.from(map.values()).sort((a, b) => b.revenue - a.revenue).slice(0, limit);
};

export const getCityRevenue = (orders: Order[]) => {
  const map = new Map<string, number>();
  realisedOrders(orders).forEach((order) => {
    map.set(order.shippingAddress.city, (map.get(order.shippingAddress.city) ?? 0) + order.total);
  });
  return Array.from(map.entries())
    .map(([city, revenue]) => ({ city, revenue }))
    .sort((a, b) => b.revenue - a.revenue);
};

export const getCustomerOrderStats = (orders: Order[], customerId: string) => {
  const customerOrders = orders.filter((order) => order.customerId === customerId && order.status !== 'cancelled');
  return {
    count: customerOrders.length,
    spent: customerOrders.reduce((sum, order) => sum + order.total, 0),
    lastOrder: customerOrders.sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt))[0],
  };
};

export const getLowStockProducts = (products: Product[], threshold = 15) =>
  products.filter((product) => product.inventory <= threshold).sort((a, b) => a.inventory - b.inventory);

export const getRecentActivity = (orders: Order[], limit = 6) =>
  orders
    .flatMap((order) =>
      order.timeline.map((event) => ({
        ...event,
        reference: order.reference,
        customer: order.customerName,
        total: order.total,
      })),
    )
    .sort((a, b) => +new Date(b.at) - +new Date(a.at))
    .slice(0, limit);
