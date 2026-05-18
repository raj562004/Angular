class Api::MatchesController < ApplicationController

  def index

    response = HTTParty.get(

      "https://imdb236.p.rapidapi.com/api/imdb/cast/nm0000190/titles",

      headers: {

        "X-RapidAPI-Key" => "f60a8e7783mshbc687264334fcb2p19b180jsn640cc0efcb9a",

        "X-RapidAPI-Host" => "imdb236.p.rapidapi.com"

      }

    )

    movies = response.parsed_response.map do |movie|

      {
        title: movie["primaryTitle"],
        description: movie["description"],
        image: movie["primaryImage"],
        rating: movie["averageRating"],
        year: movie["startYear"],
        type: movie["type"]
      }

    end

    render json: movies

  end

end