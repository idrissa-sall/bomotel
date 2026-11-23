<?php

namespace App\Controller;

use App\Repository\NoticeRepository;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

final class HomeController extends AbstractController
{
    #[Route('/', name: 'app_home')]
    public function index(NoticeRepository $noticeRepository): Response
    {
        // retrieve the list of last 3 notices
        $notices = $noticeRepository->findBy(['status' => true], ['id' => 'DESC'], 3);

        return $this->render('home/index.html.twig', [
            'notices' => $notices,
        ]);
    }

    #[Route('/services-3-étoiles', name: "app_three_stars")]
    public function threeStarsService(): Response
    {
        return $this->render('services/three-stars.html.twig');
    }

    #[Route('/eco-engagement', name: "app_eco_eng")]
    public function ecoEngService(): Response
    {
        return $this->render('services/eco-eng.html.twig');
    }

    #[Route('/snacking', name: 'app_snacking')]
    public function snacking(): Response
    {
        return $this->render('services/snacking.html.twig');
    }
}
