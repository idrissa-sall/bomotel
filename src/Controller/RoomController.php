<?php

namespace App\Controller;

use App\Repository\RoomCategoryRepository;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

final class RoomController extends AbstractController
{
    #[Route('/rooms', name: 'app_rooms')]
    public function index(RoomCategoryRepository $roomCategoryRepository): Response
    {
        $roomCategories = $roomCategoryRepository->findAllInDisplayOrder();

        return $this->render('room/index.html.twig', [
            'roomCategories' => $roomCategories,
        ]);
    }
}