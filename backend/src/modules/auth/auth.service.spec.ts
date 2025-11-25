import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from './auth.service';
import { PrismaService } from '../../database/prisma.service';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { ConflictException, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';

describe('AuthService', () => {
  let service: AuthService;
  let prismaService: PrismaService;
  let jwtService: JwtService;

  const mockPrismaService = {
    tenant: {
      findUnique: jest.fn(),
      create: jest.fn(),
    },
    user: {
      findFirst: jest.fn(),
      findUnique: jest.fn(),
      create: jest.fn(),
    },
    refreshToken: {
      create: jest.fn(),
      findFirst: jest.fn(),
      updateMany: jest.fn(),
    },
    $transaction: jest.fn(),
  };

  const mockJwtService = {
    sign: jest.fn(),
    verify: jest.fn(),
  };

  const mockConfigService = {
    get: jest.fn((key: string) => {
      const config = {
        'jwt.secret': 'test-secret',
        'jwt.expiresIn': '15m',
        'jwt.refreshSecret': 'test-refresh-secret',
        'jwt.refreshExpiresIn': '7d',
      };
      return config[key];
    }),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: PrismaService, useValue: mockPrismaService },
        { provide: JwtService, useValue: mockJwtService },
        { provide: ConfigService, useValue: mockConfigService },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
    prismaService = module.get<PrismaService>(PrismaService);
    jwtService = module.get<JwtService>(JwtService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('registerTenant', () => {
    it('should register a new tenant successfully', async () => {
      const dto = {
        tenantName: 'Test Company',
        tenantSlug: 'test-company',
        name: 'John Doe',
        email: 'john@test.com',
        password: 'Test123!',
      };

      mockPrismaService.tenant.findUnique.mockResolvedValue(null);
      mockPrismaService.$transaction.mockResolvedValue({
        tenant: {
          id: 'tenant-1',
          name: 'Test Company',
          slug: 'test-company',
        },
        user: {
          id: 'user-1',
          tenantId: 'tenant-1',
          email: 'john@test.com',
          name: 'John Doe',
          role: 'OWNER',
        },
      });

      mockJwtService.sign.mockReturnValue('mock-token');
      mockPrismaService.refreshToken.create.mockResolvedValue({});

      const result = await service.registerTenant(dto);

      expect(result).toHaveProperty('accessToken');
      expect(result).toHaveProperty('refreshToken');
      expect(result.user.email).toBe(dto.email);
    });

    it('should throw ConflictException if tenant slug exists', async () => {
      const dto = {
        tenantName: 'Test Company',
        tenantSlug: 'existing-slug',
        name: 'John Doe',
        email: 'john@test.com',
        password: 'Test123!',
      };

      mockPrismaService.tenant.findUnique.mockResolvedValue({ id: 'existing' });

      await expect(service.registerTenant(dto)).rejects.toThrow(ConflictException);
    });
  });

  describe('login', () => {
    it('should login user successfully', async () => {
      const dto = {
        email: 'john@test.com',
        password: 'Test123!',
      };

      const mockUser = {
        id: 'user-1',
        tenantId: 'tenant-1',
        email: 'john@test.com',
        name: 'John Doe',
        role: 'OWNER',
        passwordHash: await bcrypt.hash('Test123!', 10),
        isActive: true,
        tenant: {
          id: 'tenant-1',
          name: 'Test Company',
          isActive: true,
        },
      };

      mockPrismaService.user.findFirst.mockResolvedValue(mockUser);
      mockJwtService.sign.mockReturnValue('mock-token');
      mockPrismaService.refreshToken.create.mockResolvedValue({});

      const result = await service.login(dto);

      expect(result).toHaveProperty('accessToken');
      expect(result).toHaveProperty('refreshToken');
      expect(result.user.email).toBe(dto.email);
    });

    it('should throw UnauthorizedException for invalid credentials', async () => {
      const dto = {
        email: 'john@test.com',
        password: 'WrongPassword',
      };

      mockPrismaService.user.findFirst.mockResolvedValue(null);

      await expect(service.login(dto)).rejects.toThrow(UnauthorizedException);
    });
  });
});
