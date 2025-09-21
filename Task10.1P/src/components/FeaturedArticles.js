import React from 'react';
import { Card, Button } from 'semantic-ui-react';
import ArticleCard from './ArticleCard';

const articles = [
  {
    title: "Banks Break down",
    description: "Technical errors",
    author: "Banker",
    image: "/images/2.jpg"
  },
  {
    title: "Dogs are fading",
    description: "Should you really keep dogs?",
    author: "Dog lover",
    image: "/images/1.jpg"
  },
  {
    title: "Circus",
    description: "Circus breakdown",
    author: "Sara Lee",
    image: "/images/4.jpg" 
  },
  {
    title: "stocks",
    description: "Stocks Rise",
    author: "Mike Ross",
    image: "/images/3.jpg"
  }
];


function FeaturedArticles() {
  return (
    <div style={{ margin: '20px' }}>
      <h2 style={{ textAlign: 'center' }}>Featured Articles</h2>
      <Card.Group itemsPerRow={4}>
        {articles.map((a, index) => (
          <ArticleCard key={index} {...a} />
        ))}
      </Card.Group> 
      <div style={{ textAlign: 'center', marginTop: '10px' }}>
        <Button>See all articles</Button>
      </div>
    </div>
  );
}


export default FeaturedArticles;
