import { PoliciesRepository } from './policies.repository';
import { Injectable } from '@nestjs/common';
import { Policy } from './policy.entity';

@Injectable()
export class PoliciesService {
  constructor(private readonly repository: PoliciesRepository) {}

  async create(policy: Policy): Promise<Policy> {
    policy.active = true;
    return await this.repository.save(policy);
  }

  async getAllActivePolicies(): Promise<Policy[]> {
    return await this.repository.findAllActive();
  }
}
