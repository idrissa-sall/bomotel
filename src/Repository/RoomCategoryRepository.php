<?php

namespace App\Repository;

use App\Entity\RoomCategory;
use App\Enum\RoomCategoryEnum;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

/**
 * @extends ServiceEntityRepository<RoomCategory>
 */
class RoomCategoryRepository extends ServiceEntityRepository
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, RoomCategory::class);
    }

    /** Retourne les catégories triées en PHP selon l'ordre de déclaration de l'enum.
     * @return RoomCategory[]
     */
    public function findAllInDisplayOrder(): array
    {
        $categories = $this->findAll();
        $order = array_flip(array_map(
            static fn(RoomCategoryEnum $category) => $category->value,
            RoomCategoryEnum::cases()
        ));

        usort(
            $categories,
            static fn(RoomCategory $a, RoomCategory $b) =>
                ($order[$a->getLabel()?->value] ?? PHP_INT_MAX)
                <=> ($order[$b->getLabel()?->value] ?? PHP_INT_MAX)
        );

        return $categories;
    }

//    /**
//     * @return RoomCategory[] Returns an array of RoomCategory objects
//     */
//    public function findByExampleField($value): array
//    {
//        return $this->createQueryBuilder('r')
//            ->andWhere('r.exampleField = :val')
//            ->setParameter('val', $value)
//            ->orderBy('r.id', 'ASC')
//            ->setMaxResults(10)
//            ->getQuery()
//            ->getResult()
//        ;
//    }

//    public function findOneBySomeField($value): ?RoomCategory
//    {
//        return $this->createQueryBuilder('r')
//            ->andWhere('r.exampleField = :val')
//            ->setParameter('val', $value)
//            ->getQuery()
//            ->getOneOrNullResult()
//        ;
//    }
}
