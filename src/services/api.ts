import { PortfolioItem, BookingRequest, ContactMessage, ApiResponse } from '../types';
import { STUDIO_CONTENT } from '../content';

// In-memory mock database for bookings & contact submissions
const bookingsStore: (BookingRequest & { id: string; createdAt: string })[] = [];
const contactStore: (ContactMessage & { id: string; createdAt: string })[] = [];

/**
 * Full-stack API Client
 * Simulates asynchronous server API endpoints with validation & error handling
 */
export const StudioApi = {
  /**
   * GET /api/portfolio
   * Retrieves portfolio items, optionally filtered by category
   */
  async getPortfolio(category?: string): Promise<ApiResponse<PortfolioItem[]>> {
    await new Promise((resolve) => setTimeout(resolve, 300)); // Simulate API latency

    let items = STUDIO_CONTENT.portfolio;
    if (category && category !== 'all') {
      items = items.filter((item) => item.category === category);
    }

    return {
      success: true,
      message: `Retrieved ${items.length} portfolio items successfully.`,
      data: items,
      timestamp: new Date().toISOString(),
    };
  },

  /**
   * GET /api/portfolio/:id
   * Retrieves a single portfolio item by ID
   */
  async getPortfolioById(id: string): Promise<ApiResponse<PortfolioItem>> {
    await new Promise((resolve) => setTimeout(resolve, 200));

    const item = STUDIO_CONTENT.portfolio.find((p) => p.id === id);
    if (!item) {
      return {
        success: false,
        message: `Portfolio item with ID ${id} not found.`,
        timestamp: new Date().toISOString(),
      };
    }

    return {
      success: true,
      message: 'Portfolio item found.',
      data: item,
      timestamp: new Date().toISOString(),
    };
  },

  /**
   * POST /api/booking
   * Creates a new commission / photoshoot booking request
   */
  async createBooking(request: BookingRequest): Promise<ApiResponse<{ bookingId: string }>> {
    await new Promise((resolve) => setTimeout(resolve, 600));

    // Basic validation
    if (!request.name || !request.email || !request.packageId) {
      return {
        success: false,
        message: 'Validation error: Name, Email, and Package selection are required.',
        timestamp: new Date().toISOString(),
      };
    }

    const bookingId = `BK-${Date.now().toString(36).toUpperCase()}`;
    const record = {
      ...request,
      id: bookingId,
      createdAt: new Date().toISOString(),
    };

    bookingsStore.push(record);

    return {
      success: true,
      message: `Commission request ${bookingId} submitted successfully. Studio team will respond within 24 hours.`,
      data: { bookingId },
      timestamp: new Date().toISOString(),
    };
  },

  /**
   * POST /api/contact
   * Submits a general contact / inquiry message
   */
  async submitContact(message: ContactMessage): Promise<ApiResponse<{ messageId: string }>> {
    await new Promise((resolve) => setTimeout(resolve, 500));

    if (!message.name || !message.email || !message.message) {
      return {
        success: false,
        message: 'Validation error: Name, Email, and Message body are required.',
        timestamp: new Date().toISOString(),
      };
    }

    const messageId = `MSG-${Date.now().toString(36).toUpperCase()}`;
    contactStore.push({
      ...message,
      id: messageId,
      createdAt: new Date().toISOString(),
    });

    return {
      success: true,
      message: 'Message dispatched directly to studio principal.',
      data: { messageId },
      timestamp: new Date().toISOString(),
    };
  },

  /**
   * GET /api/stats
   * Returns current studio system status & stored metrics
   */
  async getSystemStats(): Promise<ApiResponse<{ totalBookings: number; totalInquiries: number }>> {
    return {
      success: true,
      message: 'System stats retrieved.',
      data: {
        totalBookings: bookingsStore.length,
        totalInquiries: contactStore.length,
      },
      timestamp: new Date().toISOString(),
    };
  },
};
