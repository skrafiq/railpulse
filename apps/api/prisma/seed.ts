import { PrismaClient, UserRole, TrainType } from '@prisma/client';
import * as argon2 from 'argon2';
import { MOCK_STATIONS, MOCK_TRAINS } from '../src/providers/mock/mock-dataset';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting RailPulse Database Seeding (Phase 1 & Phase 2)...');

  // 1. Seed Core Users
  const passwordHash = await argon2.hash('RailPulse@2026!');

  const admin = await prisma.user.upsert({
    where: { email: 'admin@railpulse.app' },
    update: {},
    create: {
      email: 'admin@railpulse.app',
      passwordHash,
      fullName: 'System Administrator',
      role: UserRole.ADMIN,
      isEmailVerified: true,
      phoneNumber: '+919876543210',
    },
  });

  const operator = await prisma.user.upsert({
    where: { email: 'operator@railpulse.app' },
    update: {},
    create: {
      email: 'operator@railpulse.app',
      passwordHash,
      fullName: 'Chief Data Operator',
      role: UserRole.DATA_OPERATOR,
      isEmailVerified: true,
      phoneNumber: '+919876543211',
    },
  });

  const passenger = await prisma.user.upsert({
    where: { email: 'passenger@railpulse.app' },
    update: {},
    create: {
      email: 'passenger@railpulse.app',
      passwordHash,
      fullName: 'Rahul Sharma',
      role: UserRole.PASSENGER,
      isEmailVerified: true,
      phoneNumber: '+919876543212',
    },
  });

  console.log(`✅ Seeded users (Admin: ${admin.email}, Operator: ${operator.email}, Passenger: ${passenger.email})`);

  // 2. Seed 52 Stations
  const stationIdMap = new Map<string, string>();

  for (const stn of MOCK_STATIONS) {
    const created = await prisma.station.upsert({
      where: { code: stn.code },
      update: {
        name: stn.name,
        city: stn.city,
        state: stn.state,
        latitude: stn.latitude,
        longitude: stn.longitude,
        facilities: stn.facilities as any,
      },
      create: {
        code: stn.code,
        name: stn.name,
        city: stn.city,
        state: stn.state,
        latitude: stn.latitude,
        longitude: stn.longitude,
        facilities: stn.facilities as any,
      },
    });
    stationIdMap.set(stn.code, created.id);
  }

  console.log(`✅ Seeded ${MOCK_STATIONS.length} railway stations.`);

  // 3. Seed Trains & Train Stops
  for (const t of MOCK_TRAINS) {
    const sourceStationId = stationIdMap.get(t.sourceStationCode);
    const destStationId = stationIdMap.get(t.destStationCode);

    if (!sourceStationId || !destStationId) continue;

    const train = await prisma.train.upsert({
      where: { trainNumber: t.trainNumber },
      update: {
        name: t.name,
        trainType: t.trainType as TrainType,
        sourceStationId,
        destinationStationId: destStationId,
        runsOnDays: t.runsOnDays,
        availableClasses: t.availableClasses,
      },
      create: {
        trainNumber: t.trainNumber,
        name: t.name,
        trainType: t.trainType as TrainType,
        sourceStationId,
        destinationStationId: destStationId,
        runsOnDays: t.runsOnDays,
        availableClasses: t.availableClasses,
      },
    });

    // Delete existing stops to prevent duplication
    await prisma.trainStop.deleteMany({ where: { trainId: train.id } });

    // Seed stops
    for (const stop of t.stops) {
      const stopStationId = stationIdMap.get(stop.stationCode);
      if (stopStationId) {
        await prisma.trainStop.create({
          data: {
            trainId: train.id,
            stationId: stopStationId,
            stopSequence: stop.stopSequence,
            scheduledArrival: stop.scheduledArrival,
            scheduledDeparture: stop.scheduledDeparture,
            haltMinutes: stop.haltMinutes,
            distanceKm: stop.distanceKm,
            platformNumber: stop.platformNumber,
            dayOffset: stop.dayOffset,
          },
        });
      }
    }
  }

  console.log(`✅ Seeded ${MOCK_TRAINS.length} trains with complete route stop sequences.`);
  console.log('✨ Database Seeding Complete.');
}

main()
  .catch((e) => {
    console.error('❌ Seeding error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
