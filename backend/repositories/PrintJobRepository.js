import BaseRepository from './BaseRepository.js';
import PrintJob from '../models/PrintJob.js';

class PrintJobRepository extends BaseRepository {
  constructor() {
    super(PrintJob);
  }

  async findPendingByRestaurant(restaurantId, limit = 20) {
    return this.model.find({ restaurantId, status: 'pendiente' }).sort({ createdAt: 1 }).limit(limit);
  }
}

export default new PrintJobRepository();
