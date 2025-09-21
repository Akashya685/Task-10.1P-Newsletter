import React from 'react';
import { Card, Button } from 'semantic-ui-react';
import TutorialCard from './TutorialCard';

const tutorials = [
  {
    title: "How to learn science",
    description: "Organic Chem",
    author: "ScienceKing",
    image: "/images/science.jpg"
  },
  {
    title: "Learn Loans",
    description: "Financial guidance",
    author: "Moneymaker",
    image: "/images/banks.jpg"
  },
  {
    title: "Circus",
    description: "Circus breakdown",
    author: "Sara Lee",
    image: "/images/Circus.jpg"
  },
  {
    title: "stocks",
    description: "Stocks Rise",
    author: "Mike Ross",
    image: "/images/Nvidia.jpg"
  }
];


function FeaturedTutorials() {
  return (
    <div style={{ margin: '20px' }}>
      <h2 style={{ textAlign: 'center' }}>Featured Tutorials</h2>
      <Card.Group itemsPerRow={4}>
        {tutorials.map((t, index) => (
          <TutorialCard key={index} {...t} />
        ))}
      </Card.Group>
      <div style={{ textAlign: 'center', marginTop: '10px' }}>
        <Button>See all tutorials</Button>
      </div>
    </div>
  );
}

export default FeaturedTutorials;
